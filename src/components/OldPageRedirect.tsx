import { Navigate, useLocation } from 'react-router-dom';
import { REDIRECTS } from '../data/services';

/** Sends visitors from a former product or service address to the page that covers it now. */
export function OldPageRedirect() {
  const { pathname } = useLocation();
  return <Navigate to={REDIRECTS[pathname.replace(/\/$/, '')] ?? '/services'} replace />;
}
