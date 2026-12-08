import type { ComponentType } from 'react';
import { createRoot, Root } from 'react-dom/client';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'client' | 'craftsman';
}
export interface MfeProps {
  token: string;
  user: User;
}

/** Wraps a React component as a custom element: the framework-agnostic contract with the shell. */
export function defineMfe(tag: string, Component: ComponentType<MfeProps>) {
  if (customElements.get(tag)) return;
  customElements.define(
    tag,
    class extends HTMLElement {
      static observedAttributes = ['token', 'user'];
      private root?: Root;

      connectedCallback() {
        this.root = createRoot(this);
        this.render();
      }
      attributeChangedCallback() {
        this.render();
      }
      disconnectedCallback() {
        const root = this.root;
        this.root = undefined;
        // Defer: the host framework may still be mid-render when it removes us.
        queueMicrotask(() => root?.unmount());
      }
      private render() {
        const token = this.getAttribute('token');
        const user = JSON.parse(this.getAttribute('user') ?? 'null') as User | null;
        if (this.root && token && user) this.root.render(<Component token={token} user={user} />);
      }
    },
  );
}
