declare module 'react-dom/client' {
  import type { ReactNode } from 'react';

  export interface Root {
    render(children: ReactNode): void;
    unmount(): void;
  }

  export function createRoot(
    container: Element | DocumentFragment,
    options?: unknown,
  ): Root;

  export function hydrateRoot(
    container: Element | Document,
    children: ReactNode,
    options?: unknown,
  ): Root;

  const ReactDOMClient: {
    createRoot: typeof createRoot;
    hydrateRoot: typeof hydrateRoot;
  };

  export default ReactDOMClient;
}

