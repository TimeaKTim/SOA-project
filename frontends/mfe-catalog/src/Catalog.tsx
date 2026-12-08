import { FormEvent, useEffect, useState } from 'react';
import { api, emit } from './api';
import type { MfeProps } from './define';

export interface Craftsman {
  id: number;
  name: string;
  trade: string;
  city: string;
  hourlyRate: number;
  bio: string;
  rating: number;
  jobsDone: number;
}
interface Quote {
  currency: string;
  labour: number;
  weekendSurcharge: number;
  urgentSurcharge: number;
  calloutFee: number;
  vat: number;
  total: number;
}

export function Catalog({ token, user }: MfeProps) {
  const [facets, setFacets] = useState<{ trades: string[]; cities: string[] }>({ trades: [], cities: [] });
  const [filters, setFilters] = useState({ trade: '', city: '', q: '' });
  const [items, setItems] = useState<Craftsman[]>([]);
  const [cache, setCache] = useState('');
  const [error, setError] = useState('');
  const [booking, setBooking] = useState<Craftsman | null>(null);

  useEffect(() => {
    api<typeof facets>(token, '/craftsmen/facets').then((r) => setFacets(r.data)).catch(() => undefined);
  }, [token]);

  useEffect(() => {
    const t = setTimeout(() => {
      const qs = new URLSearchParams(filters).toString();
      api<Craftsman[]>(token, `/craftsmen?${qs}`)
        .then((r) => {
          setItems(r.data);
          setCache(r.headers.get('x-cache') ?? '');
          setError('');
        })
        .catch((e) => setError(e.message));
    }, 250);
    return () => clearTimeout(t);
  }, [token, filters]);

  const set = (k: keyof typeof filters) => (e: { target: { value: string } }) =>
    setFilters({ ...filters, [k]: e.target.value });

  return (
    <section>
      <div className="section-head">
        <div>
          <h2>Find a craftsman</h2>
          <div className="muted small">
            {items.length} result{items.length === 1 ? '' : 's'}
            {cache && <> · catalog cache <span className="badge">{cache}</span></>}
          </div>
        </div>
        <div className="row wrap">
          <input className="input" placeholder="Search…" value={filters.q} onChange={set('q')} />
          <select className="input" value={filters.trade} onChange={set('trade')}>
            <option value="">All trades</option>
            {facets.trades.map((t) => <option key={t}>{t}</option>)}
          </select>
          <select className="input" value={filters.city} onChange={set('city')}>
            <option value="">All cities</option>
            {facets.cities.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="grid">
        {items.map((c) => (
          <article key={c.id} className="card stack">
            <div className="row between">
              <h3>{c.name}</h3>
              <span className="badge badge-accent">{c.trade}</span>
            </div>
            <div className="muted small">
              📍 {c.city} · ★ {c.rating.toFixed(1)} · {c.jobsDone} job{c.jobsDone === 1 ? '' : 's'} done
            </div>
            <p style={{ margin: 0 }}>{c.bio}</p>
            <div className="row between">
              <b>{c.hourlyRate} RON/h</b>
              {user.role === 'client' && (
                <button className="btn btn-primary btn-sm" onClick={() => setBooking(c)}>
                  Book
                </button>
              )}
            </div>
          </article>
        ))}
      </div>

      {booking && <BookingDialog token={token} craftsman={booking} onClose={() => setBooking(null)} />}
    </section>
  );
}

const nextSaturday = () => {
  const d = new Date();
  d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7 || 7));
  return d.toISOString().slice(0, 10);
};

function BookingDialog({ token, craftsman, onClose }: { token: string; craftsman: Craftsman; onClose: () => void }) {
  const [form, setForm] = useState({ scheduledFor: nextSaturday(), hours: 2, urgent: false, description: '' });
  const [quote, setQuote] = useState<Quote | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  // Live price preview, computed by the quote-fn FaaS function behind the API.
  useEffect(() => {
    const t = setTimeout(() => {
      api<Quote>(token, '/quotes', {
        method: 'POST',
        body: { craftsmanId: craftsman.id, hours: Number(form.hours), scheduledFor: form.scheduledFor, urgent: form.urgent },
      })
        .then((r) => setQuote(r.data))
        .catch(() => setQuote(null));
    }, 300);
    return () => clearTimeout(t);
  }, [token, craftsman.id, form.hours, form.scheduledFor, form.urgent]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { data } = await api(token, '/bookings', {
        method: 'POST',
        body: { craftsmanId: craftsman.id, ...form, hours: Number(form.hours) },
      });
      emit('mesteri:booking-created', data);
      emit('mesteri:navigate', { tab: 'bookings' });
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <div
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, background: 'rgb(0 0 0 / 0.4)', display: 'grid', placeItems: 'center', padding: 16, zIndex: 50 }}
    >
      <form className="card stack" style={{ width: '100%', maxWidth: 480 }} onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <div>
          <h2>Book {craftsman.name}</h2>
          <div className="muted small">
            {craftsman.trade} · {craftsman.city} · {craftsman.hourlyRate} RON/h
          </div>
        </div>
        <div className="row">
          <label className="field" style={{ flex: 1 }}>
            Date
            <input className="input" type="date" required value={form.scheduledFor} onChange={(e) => setForm({ ...form, scheduledFor: e.target.value })} />
          </label>
          <label className="field" style={{ width: 110 }}>
            Hours
            <input className="input" type="number" min={0.5} step={0.5} required value={form.hours} onChange={(e) => setForm({ ...form, hours: Number(e.target.value) })} />
          </label>
        </div>
        <label className="check">
          <input type="checkbox" checked={form.urgent} onChange={(e) => setForm({ ...form, urgent: e.target.checked })} />
          Urgent (+50% labour)
        </label>
        <label className="field">
          What needs doing?
          <textarea className="input" rows={3} required minLength={5} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </label>

        {quote && (
          <div className="card" style={{ background: 'var(--surface-2)', boxShadow: 'none' }}>
            <div className="muted small" style={{ marginBottom: 6 }}>Estimate · priced by the quote-fn function (FaaS)</div>
            <QuoteLine label="Labour" value={quote.labour} />
            {quote.weekendSurcharge > 0 && <QuoteLine label="Weekend surcharge" value={quote.weekendSurcharge} />}
            {quote.urgentSurcharge > 0 && <QuoteLine label="Urgent surcharge" value={quote.urgentSurcharge} />}
            <QuoteLine label="Call-out fee" value={quote.calloutFee} />
            <QuoteLine label="VAT 19%" value={quote.vat} />
            <div className="row between" style={{ marginTop: 6, fontWeight: 700 }}>
              <span>Total</span>
              <span>{quote.total.toFixed(2)} {quote.currency}</span>
            </div>
          </div>
        )}

        {error && <div className="error">{error}</div>}
        <div className="row" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" disabled={busy}>Send request</button>
        </div>
      </form>
    </div>
  );
}

const QuoteLine = ({ label, value }: { label: string; value: number }) => (
  <div className="row between small">
    <span>{label}</span>
    <span className="num">{value.toFixed(2)}</span>
  </div>
);
