import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { api, emit } from './api';
import { defineMfe, MfeProps } from './define';

interface Notification {
  id: string;
  type: string;
  title: string;
  body: string;
  bookingId?: number;
  read: boolean;
  createdAt: string;
}

/**
 * Notification bell. Holds one WebSocket to whichever gateway replica nginx picks; the
 * Redis adapter on the gateways routes server-side pushes to this socket's room.
 */
function Notifications({ token }: MfeProps) {
  const [items, setItems] = useState<Notification[]>([]);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<Notification | null>(null);
  const [conn, setConn] = useState<{ online: boolean; instance?: string }>({ online: false });
  const socketRef = useRef<Socket>();

  useEffect(() => {
    api<Notification[]>(token, '/notifications').then((r) => setItems(r.data)).catch(() => undefined);

    // Websocket-only transport → no sticky sessions needed behind the load balancer.
    const socket = io({ path: '/socket.io', transports: ['websocket'], auth: { token } });
    socketRef.current = socket;
    socket.on('hello', (h: { instance: string }) => setConn({ online: true, instance: h.instance }));
    socket.on('disconnect', () => setConn({ online: false }));
    socket.on('connect_error', () => setConn({ online: false }));
    socket.on('notification', (n: Notification) => {
      setItems((prev) => [n, ...prev.filter((p) => p.id !== n.id)].slice(0, 50));
      setToast(n);
      emit('mesteri:notification', n); // lets other micro-frontends refresh
    });
    return () => {
      socket.disconnect();
    };
  }, [token]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(t);
  }, [toast]);

  const unread = items.filter((n) => !n.read).length;

  async function markRead(n: Notification) {
    if (!n.read) {
      setItems((prev) => prev.map((p) => (p.id === n.id ? { ...p, read: true } : p)));
      await api(token, `/notifications/${n.id}/read`, { method: 'POST' }).catch(() => undefined);
    }
    setOpen(false);
    emit('mesteri:navigate', { tab: 'bookings' });
  }
  async function markAll() {
    setItems((prev) => prev.map((p) => ({ ...p, read: true })));
    await api(token, '/notifications/read-all', { method: 'POST' }).catch(() => undefined);
  }

  return (
    <div style={{ position: 'relative' }}>
      <button
        className="btn btn-ghost"
        onClick={() => setOpen(!open)}
        aria-label={`Notifications, ${unread} unread`}
        title={conn.online ? `Live via gateway ${conn.instance}` : 'Offline: reconnecting…'}
        style={{ position: 'relative', padding: '6px 10px' }}
      >
        🔔
        <span
          style={{
            position: 'absolute', bottom: 4, right: 4, width: 8, height: 8, borderRadius: 99,
            background: conn.online ? 'var(--ok)' : 'var(--muted)',
          }}
        />
        {unread > 0 && (
          <span
            style={{
              position: 'absolute', top: -4, right: -4, minWidth: 18, height: 18, padding: '0 5px', borderRadius: 99,
              background: 'var(--accent)', color: 'var(--accent-ink)', fontSize: 11, lineHeight: '18px', fontWeight: 700,
            }}
          >
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div
          className="card"
          style={{
            position: 'absolute', right: 0, top: 'calc(100% + 8px)', width: 'min(360px, 90vw)', maxHeight: 440,
            overflowY: 'auto', padding: 0, zIndex: 40,
          }}
        >
          <div className="row between" style={{ padding: '12px 14px', borderBottom: '1px solid var(--border)' }}>
            <b>Notifications</b>
            {unread > 0 && <button className="link" style={{ margin: 0 }} onClick={markAll}>Mark all read</button>}
          </div>
          {items.length === 0 && <div className="muted small" style={{ padding: 14 }}>Nothing yet.</div>}
          {items.map((n) => (
            <button
              key={n.id}
              onClick={() => markRead(n)}
              style={{
                display: 'block', width: '100%', textAlign: 'left', border: 0, font: 'inherit', color: 'inherit',
                cursor: 'pointer', padding: '10px 14px', borderBottom: '1px solid var(--border)',
                background: n.read ? 'transparent' : 'var(--accent-soft)',
              }}
            >
              <div style={{ fontWeight: 600 }}>{n.title}</div>
              <div className="small">{n.body}</div>
              <div className="muted small">{new Date(n.createdAt).toLocaleString()}</div>
            </button>
          ))}
          <div className="muted small" style={{ padding: '8px 14px' }}>
            {conn.online ? <>● live · socket on gateway <code>{conn.instance}</code></> : '○ offline, reconnecting…'}
          </div>
        </div>
      )}

      {toast && (
        <div
          className="card"
          role="status"
          style={{ position: 'fixed', right: 16, bottom: 16, width: 'min(340px, calc(100vw - 32px))', zIndex: 60, borderLeft: '4px solid var(--accent)' }}
        >
          <div style={{ fontWeight: 600 }}>{toast.title}</div>
          <div className="small">{toast.body}</div>
        </div>
      )}
    </div>
  );
}

defineMfe('mfe-notifications', Notifications);
