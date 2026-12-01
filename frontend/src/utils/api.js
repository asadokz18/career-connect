const isLocalhost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

// Use VITE_API_URL when defined; otherwise keep relative /api proxy on localhost and live backend on Vercel
export const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  (isLocalhost ? '' : 'https://career-connect-zeta-one.vercel.app')
).replace(/\/$/, '');

export const apiUrl = (path = '') => {
  if (!path) return API_BASE_URL;
  if (/^https?:\/\//i.test(path)) return path;
  return `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
};
