import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { loadPages, preloadPage } from './pageLoader';
import './index.css';

// After an update of the website, an open tab may ask for a page file that no longer exists: load the new version, once.
window.addEventListener('vite:preloadError', (event) => {
  const last = Number(sessionStorage.getItem('reloaded-at') ?? 0);
  if (Date.now() - last < 10_000) return;
  event.preventDefault();
  sessionStorage.setItem('reloaded-at', String(Date.now()));
  window.location.reload();
});

// Pointing at a link, touching it or reaching it by keyboard already fetches the page behind it.
const onIntent = (event: Event) => {
  const link = (event.target as Element | null)?.closest?.('a');
  if (link && link.origin === window.location.origin) preloadPage(link.pathname);
};
for (const name of ['pointerover', 'touchstart', 'focusin']) document.addEventListener(name, onIntent, { passive: true });

const root = document.getElementById('root')!;

loadPages(window.location.pathname).then((pages) => {
  // Built pages already contain their HTML. `npm run dev` starts empty, and 404.html serves many addresses, so both render afresh.
  if (root.hasChildNodes() && !root.hasAttribute('data-fresh')) hydrateRoot(root, <App pages={pages} />);
  else createRoot(root).render(<App pages={pages} />);
});
