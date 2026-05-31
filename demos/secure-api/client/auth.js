const BASE = 'http://localhost:3000';

// Token stored in localStorage so it persists across pages.
// Note: in production, prefer httpOnly cookies instead.
function getToken()    { return localStorage.getItem('token'); }
function setToken(t)   { localStorage.setItem('token', t); }
function clearToken()  { localStorage.removeItem('token'); }

// Wrapper around fetch that attaches the Authorization header when a token exists.
async function apiFetch(path, options = {}) {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return fetch(BASE + path, { ...options, headers });
}
