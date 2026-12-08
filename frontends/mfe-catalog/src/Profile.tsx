import { FormEvent, useEffect, useState } from 'react';
import { api, ApiError } from './api';
import type { MfeProps } from './define';
import type { Craftsman } from './Catalog';

/** Lets a craftsman create or edit their public profile. */
export function Profile({ token, user }: MfeProps) {
  const [form, setForm] = useState({ name: user.name, trade: '', city: '', hourlyRate: 80, bio: '' });
  const [status, setStatus] = useState<{ kind: 'ok' | 'error'; msg: string } | null>(null);

  useEffect(() => {
    api<Craftsman>(token, `/craftsmen/${user.id}`)
      .then(({ data }) => setForm({ name: data.name, trade: data.trade, city: data.city, hourlyRate: data.hourlyRate, bio: data.bio }))
      .catch((e) => {
        if (!(e instanceof ApiError && e.status === 404)) setStatus({ kind: 'error', msg: e.message });
      });
  }, [token, user.id]);

  async function save(e: FormEvent) {
    e.preventDefault();
    try {
      await api(token, '/craftsmen/me', { method: 'PUT', body: { ...form, hourlyRate: Number(form.hourlyRate) } });
      setStatus({ kind: 'ok', msg: 'Profile saved. The catalog cache was invalidated.' });
    } catch (err) {
      setStatus({ kind: 'error', msg: (err as Error).message });
    }
  }

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });

  return (
    <section style={{ maxWidth: 560 }}>
      <div className="section-head">
        <div>
          <h2>My public profile</h2>
          <div className="muted small">This is what clients see in the catalog.</div>
        </div>
      </div>
      <form className="card stack" onSubmit={save}>
        <label className="field">
          Display name
          <input className="input" required value={form.name} onChange={set('name')} />
        </label>
        <div className="row">
          <label className="field" style={{ flex: 1 }}>
            Trade
            <input className="input" required placeholder="e.g. Plumber" value={form.trade} onChange={set('trade')} />
          </label>
          <label className="field" style={{ flex: 1 }}>
            City
            <input className="input" required placeholder="e.g. București" value={form.city} onChange={set('city')} />
          </label>
        </div>
        <label className="field">
          Hourly rate (RON)
          <input className="input" type="number" min={1} required value={form.hourlyRate} onChange={set('hourlyRate')} />
        </label>
        <label className="field">
          About you
          <textarea className="input" rows={4} maxLength={500} value={form.bio} onChange={set('bio')} />
        </label>
        {status && (
          <div className={status.kind === 'error' ? 'error' : 'badge badge-COMPLETED'} style={{ padding: '8px 12px' }}>
            {status.msg}
          </div>
        )}
        <div className="row" style={{ justifyContent: 'flex-end' }}>
          <button className="btn btn-primary">Save profile</button>
        </div>
      </form>
    </section>
  );
}
