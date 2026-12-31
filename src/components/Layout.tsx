import { ReactNode, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { pathname, hash, key } = useLocation();
  // Choosing the same section again should scroll to it again.
  const jump = hash ? key : '';
  // The first page is already in the HTML: fading it in would only delay it.
  const firstPath = useRef(pathname);
  const moved = useRef(false);
  if (pathname !== firstPath.current) moved.current = true;

  useEffect(() => {
    const anchor = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!anchor) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const align = () => anchor.scrollIntoView({ behavior: 'instant' });
    align();

    // On a first visit the web font arrives after this and moves the page, so align once more,
    // unless the visitor has started to scroll.
    const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    let active = true;
    const stop = () => {
      active = false;
      inputs.forEach((name) => window.removeEventListener(name, stop));
    };
    inputs.forEach((name) => window.addEventListener(name, stop, { passive: true }));
    const loaded =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise<void>((resolve) => window.addEventListener('load', () => resolve(), { once: true }));
    Promise.all([loaded, document.fonts.ready]).then(() =>
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (active) align();
          stop();
        }),
      ),
    );
    return stop;
  }, [pathname, hash, jump]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[4px] focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <div key={pathname} className={moved.current ? 'page-in' : undefined}>
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
