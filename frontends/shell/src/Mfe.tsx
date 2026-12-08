import { createElement, useEffect, useState } from 'react';
import type { User } from './App';

/**
 * Runtime integration of a micro-frontend. Each remote is built and deployed on its own
 * and exposes `/mfe/<name>/remoteEntry.js`, an ES module that registers custom elements.
 * The shell only knows the URL and the tag name. If a remote is down, only its slot shows an
 * error and the rest of the app keeps working.
 */
const remotes = new Map<string, Promise<unknown>>();

function loadRemote(name: string) {
  if (!remotes.has(name)) {
    const p = import(/* @vite-ignore */ `/mfe/${name}/remoteEntry.js`);
    p.catch(() => remotes.delete(name)); // allow a retry on the next mount
    remotes.set(name, p);
  }
  return remotes.get(name)!;
}

interface Props {
  remote: string;
  tag: string;
  token: string;
  user: User;
  attrs?: Record<string, string>;
}

export function Mfe({ remote, tag, token, user, attrs }: Props) {
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let alive = true;
    loadRemote(remote)
      .then(() => alive && setState('ready'))
      .catch((err) => {
        console.error(`[shell] failed to load micro-frontend "${remote}"`, err);
        if (alive) setState('error');
      });
    return () => {
      alive = false;
    };
  }, [remote]);

  if (state === 'loading') return <div className="mfe-slot muted">Loading {remote}…</div>;
  if (state === 'error')
    return (
      <div className="mfe-slot mfe-error">
        The <b>{remote}</b> module is unavailable right now. The rest of the app still works.
      </div>
    );
  return createElement(tag, { token, user: JSON.stringify(user), ...attrs });
}
