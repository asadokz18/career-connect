const isLocalhost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

// VITE_API_URL is useful during local development, but a production build must
// use its same-origin Vercel rewrites rather than a localhost URL from env vars.
export const API_BASE_URL = (
  isLocalhost ? import.meta.env.VITE_API_URL || '' : ''
).replace(/\/$/, '');

export const apiUrl = (path = '') => {
  if (!path) return API_BASE_URL;
  if (/^https?:\/\//i.test(path)) return path;
  return `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
};
