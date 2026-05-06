export const TOKEN_KEY = 'token';

export const getToken = () => (import.meta.client ? localStorage.getItem(TOKEN_KEY) : null);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

// Returns the JWT payload, or null when the token is malformed.
export function decodeToken(token) {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
}

export function isTokenValid(token) {
  const payload = token ? decodeToken(token) : null;
  if (!payload) return false;
  return !payload.exp || Date.now() < payload.exp * 1000;
}
