import { useEffect, useState } from 'react';
import { api } from './api';
import type { MfeProps } from './define';

interface Stats {
  totalBookings: number;
  byStatus: Record<string, number>;
  byTrade: Record<string, number>;
  byCity: Record<string, number>;
  pipelineRon: number;
  revenueRon: number;
  recentEvents: Array<{ eventId: string; type: string; bookingId: number; status: string; trade: string; occurredAt: string }>;
}

const ron = (n: number) => `${Math.round(n).toLocaleString('ro-RO')} RON`;

/** Read model built by analytics-service from the Kafka `booking-events` stream. */
export function Stats({ token }: MfeProps) {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = () =>
      api<Stats>(token, '/stats')
        .then((r) => {
          setStats(r.data);
          setError('');
        })
        .catch((e) => setError(e.message));
    load();
    const t = setInterval(load, 4000);
    window.addEventListener('mesteri:notification', load);
    return () => {
      clearInterval(t);
      window.removeEventListener('mesteri:notification', load);
    };
  }, [token]);

  if (error) return <div className="error">{error}</div>;
  if (!stats) return <div className="muted">Loading…</div>;

  return (
    <section className="stack" style={{ gap: 16 }}>
      <div className="section-head">
        <div>
          <h2>Platform stats</h2>
          <div className="muted small">Projected from the Kafka event stream by analytics-service · refreshes every 4s</div>
        </div>
      </div>

      <div className="grid">
        <Tile label="Bookings" value={String(stats.totalBookings)} />
        <Tile label="Open pipeline" value={ron(stats.pipelineRon)} />
        <Tile label="Completed revenue" value={ron(stats.revenueRon)} />
      </div>

      <div className="grid">
        <Breakdown title="By status" data={stats.byStatus} />
        <Breakdown title="By trade" data={stats.byTrade} />
        <Breakdown title="By city" data={stats.byCity} />
      </div>

      <div className="card">
        <h3>Latest events</h3>
        {stats.recentEvents.length === 0 && <div className="muted small">No events yet. Create a booking.</div>}
        <table className="list">
          <tbody>
            {stats.recentEvents.map((e) => (
              <tr key={e.eventId}>
                <td className="muted small">{new Date(e.occurredAt).toLocaleTimeString()}</td>
                <td><code>{e.type}</code></td>
                <td>booking #{e.bookingId}</td>
                <td>{e.trade}</td>
                <td><span className={`badge badge-${e.status}`}>{e.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const Tile = ({ label, value }: { label: string; value: string }) => (
  <div className="card tile">
    <div className="muted small">{label}</div>
    <div className="value">{value}</div>
  </div>
);

function Breakdown({ title, data }: { title: string; data: Record<string, number> }) {
  const entries = Object.entries(data).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
  const max = Math.max(1, ...entries.map(([, v]) => v));
  return (
    <div className="card">
      <h3 style={{ marginBottom: 12 }}>{title}</h3>
      {entries.length === 0 && <div className="muted small">No data yet</div>}
      <div className="bars">
        {entries.map(([k, v]) => (
          <div key={k} className="bar-row">
            <span>{k}</span>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${(v / max) * 100}%` }} />
            </div>
            <span className="num">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
