import { FormEvent, useEffect, useState } from 'react';
import { Mfe } from './Mfe';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'client' | 'craftsman';
}
interface Session {
  token: string;
  user: User;
}
type Tab = 'catalog' | 'profile' | 'bookings' | 'stats';

const STORAGE_KEY = 'mesteri.session';

function readSession(): Session | null {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null');
  } catch {
    return null;
  }
}

export default function App() {
  const [session, setSession] = useState<Session | null>(readSession);
  const [tab, setTab] = useState<Tab>('catalog');

  const logout = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    setSession(null);
  };

  // Contract with the micro-frontends: they talk to the shell through window CustomEvents.
  useEffect(() => {
    const onNavigate = (e: Event) => setTab((e as CustomEvent<{ tab: Tab }>).detail.tab);
    window.addEventListener('mesteri:navigate', onNavigate);
    window.addEventListener('mesteri:unauthorized', logout);
    return () => {
      window.removeEventListener('mesteri:navigate', onNavigate);
      window.removeEventListener('mesteri:unauthorized', logout);
    };
  }, []);

  if (!session) {
    return (
      <Login
        onLogin={(s) => {
          sessionStorage.setItem(STORAGE_KEY, JSON.stringify(s));
          setSession(s);
          setTab(s.user.role === 'craftsman' ? 'bookings' : 'catalog');
        }}
      />
    );
  }

  const { token, user } = session;
  const tabs: Array<[Tab, string]> = [
    ['catalog', 'Find craftsmen'],
    ...(user.role === 'craftsman' ? [['profile', 'My profile'] as [Tab, string]] : []),
    ['bookings', user.role === 'craftsman' ? 'Job requests' : 'My bookings'],
    ['stats', 'Platform stats'],
  ];

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="logo">🛠️</span> Meșteri
        </div>
        <nav className="tabs">
          {tabs.map(([id, label]) => (
            <button key={id} className={`tab ${tab === id ? 'active' : ''}`} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </nav>
        <div className="topbar-right">
          <Mfe remote="notifications" tag="mfe-notifications" token={token} user={user} />
          <div className="whoami">
            <div>{user.name}</div>
            <div className="muted small">{user.role}</div>
          </div>
          <button className="btn btn-ghost" onClick={logout}>
            Log out
          </button>
        </div>
      </header>

      <main className="content">
        {tab === 'catalog' && <Mfe remote="catalog" tag="mfe-catalog" token={token} user={user} />}
        {tab === 'profile' && <Mfe remote="catalog" tag="mfe-catalog-profile" token={token} user={user} />}
        {tab === 'bookings' && <Mfe remote="bookings" tag="mfe-bookings" token={token} user={user} />}
        {tab === 'stats' && <Mfe remote="bookings" tag="mfe-bookings-stats" token={token} user={user} />}
      </main>

      <InstanceFooter />
    </div>
  );
}

/** Pings the API so you can watch nginx spread requests across the gateway replicas. */
function InstanceFooter() {
  const [instance, setInstance] = useState('…');
  useEffect(() => {
    const ping = () =>
      fetch('/api/health')
        .then((r) => r.json())
        .then((d) => setInstance(d.instance))
        .catch(() => setInstance('unreachable'));
    ping();
    const t = setInterval(ping, 3000);
    return () => clearInterval(t);
  }, []);
  return (
    <footer className="footer muted small">
      Shell + 3 micro-frontends · API served by gateway replica <code>{instance}</code>
    </footer>
  );
}

const DEMO = [
  { email: 'ana@demo.ro', label: 'Ana — client' },
  { email: 'ion@demo.ro', label: 'Ion — plumber' },
  { email: 'maria@demo.ro', label: 'Maria — electrician' },
];

function Login({ onLogin }: { onLogin: (s: Session) => void }) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [form, setForm] = useState({ email: '', password: '', name: '', role: 'client' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(body: object, path: string) {
    setBusy(true);
    setError('');
    try {
      const res = await fetch(`/api/auth/${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.details?.[0]?.message ?? data.error ?? 'Request failed');
      onLogin(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === 'login') submit({ email: form.email, password: form.password }, 'login');
    else submit(form, 'register');
  };
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="login-wrap">
      <div className="card login">
        <div className="brand big">
          <span className="logo">🛠️</span> Meșteri
        </div>
        <p className="muted">Book trusted craftsmen near you: plumbers, electricians, carpenters and more.</p>

        <form onSubmit={onSubmit} className="stack">
          {mode === 'register' && (
            <>
              <label className="field">
                Full name
                <input className="input" value={form.name} onChange={set('name')} required />
              </label>
              <label className="field">
                I am a
                <select className="input" value={form.role} onChange={set('role')}>
                  <option value="client">Client looking for help</option>
                  <option value="craftsman">Craftsman offering services</option>
                </select>
              </label>
            </>
          )}
          <label className="field">
            Email
            <input className="input" type="email" value={form.email} onChange={set('email')} required />
          </label>
          <label className="field">
            Password
            <input className="input" type="password" value={form.password} onChange={set('password')} required />
          </label>
          {error && <div className="error">{error}</div>}
          <button className="btn btn-primary" disabled={busy}>
            {mode === 'login' ? 'Log in' : 'Create account'}
          </button>
        </form>

        <button className="link" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'New here? Create an account' : 'Have an account? Log in'}
        </button>

        {mode === 'login' && (
          <div className="demo">
            <div className="muted small">Demo accounts (password <code>demo1234</code>)</div>
            <div className="row wrap">
              {DEMO.map((d) => (
                <button
                  key={d.email}
                  className="btn btn-ghost"
                  disabled={busy}
                  onClick={() => submit({ email: d.email, password: 'demo1234' }, 'login')}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
