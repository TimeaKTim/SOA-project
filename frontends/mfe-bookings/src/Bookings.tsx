import { useCallback, useEffect, useState } from 'react';
import { api, emit } from './api';
import type { MfeProps } from './define';

type Status = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'COMPLETED' | 'CANCELLED';
interface Booking {
  id: number;
  clientName: string;
  craftsmanName: string;
  trade: string;
  city: string;
  description: string;
  scheduledFor: string;
  hours: number;
  urgent: boolean;
  estimate: { total: number; currency: string };
  status: Status;
  createdAt: string;
}

// Mirrors the state machine enforced by booking-service. The UI only offers valid moves.
const ACTIONS: Record<'client' | 'craftsman', Partial<Record<Status, Array<[Status, string]>>>> = {
  craftsman: {
    PENDING: [['ACCEPTED', 'Accept'], ['REJECTED', 'Reject']],
    ACCEPTED: [['COMPLETED', 'Mark completed']],
  },
  client: {
    PENDING: [['CANCELLED', 'Cancel']],
    ACCEPTED: [['CANCELLED', 'Cancel']],
  },
};

export function Bookings({ token, user }: MfeProps) {
  const [items, setItems] = useState<Booking[] | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState<number | null>(null);

  const load = useCallback(() => {
    api<Booking[]>(token, '/bookings')
      .then((r) => {
        setItems(r.data);
        setError('');
      })
      .catch((e) => setError(e.message));
  }, [token]);

  // Refresh when another micro-frontend reports something relevant.
  useEffect(() => {
    load();
    window.addEventListener('mesteri:booking-created', load);
    window.addEventListener('mesteri:notification', load);
    return () => {
      window.removeEventListener('mesteri:booking-created', load);
      window.removeEventListener('mesteri:notification', load);
    };
  }, [load]);

  async function transition(id: number, status: Status) {
    setBusy(id);
    try {
      await api(token, `/bookings/${id}/status`, { method: 'PATCH', body: { status } });
      load();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(null);
    }
  }

  const isCraftsman = user.role === 'craftsman';

  return (
    <section>
      <div className="section-head">
        <div>
          <h2>{isCraftsman ? 'Job requests' : 'My bookings'}</h2>
          <div className="muted small">Status changes notify the other party in real time.</div>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={load}>Refresh</button>
      </div>

      {error && <div className="error">{error}</div>}
      {items === null && <div className="muted">Loading…</div>}
      {items?.length === 0 && (
        <div className="card muted">
          {isCraftsman ? 'No requests yet.' : 'No bookings yet. '}
          {!isCraftsman && (
            <button className="link" onClick={() => emit('mesteri:navigate', { tab: 'catalog' })}>
              Find a craftsman →
            </button>
          )}
        </div>
      )}

      {!!items?.length && (
        <div className="card" style={{ padding: 0, overflowX: 'auto' }}>
          <table className="list">
            <thead>
              <tr>
                <th>#</th>
                <th>{isCraftsman ? 'Client' : 'Craftsman'}</th>
                <th>Job</th>
                <th>When</th>
                <th className="num">Estimate</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {items.map((b) => (
                <tr key={b.id}>
                  <td className="muted">{b.id}</td>
                  <td>
                    <b>{isCraftsman ? b.clientName : b.craftsmanName}</b>
                    <div className="muted small">{b.trade} · {b.city}</div>
                  </td>
                  <td style={{ maxWidth: 280 }}>
                    {b.description}
                    {b.urgent && <> <span className="badge badge-REJECTED">URGENT</span></>}
                  </td>
                  <td>
                    {b.scheduledFor}
                    <div className="muted small">{b.hours}h</div>
                  </td>
                  <td className="num">{b.estimate.total.toFixed(2)} {b.estimate.currency}</td>
                  <td><span className={`badge badge-${b.status}`}>{b.status}</span></td>
                  <td>
                    <div className="row" style={{ justifyContent: 'flex-end' }}>
                      {(ACTIONS[user.role][b.status] ?? []).map(([to, label]) => (
                        <button
                          key={to}
                          className={`btn btn-sm ${to === 'ACCEPTED' || to === 'COMPLETED' ? 'btn-primary' : 'btn-danger'}`}
                          disabled={busy === b.id}
                          onClick={() => transition(b.id, to)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
