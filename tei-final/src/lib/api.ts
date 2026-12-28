const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:4000/api').replace(/\/$/, '');
const TOKEN_KEY = 'tei_admin_token';

export function getAdminToken() {
  const token = sessionStorage.getItem(TOKEN_KEY);
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    if (!payload.exp || payload.exp <= Math.floor(Date.now() / 1000)) {
      sessionStorage.removeItem(TOKEN_KEY);
      return null;
    }
  } catch {
    sessionStorage.removeItem(TOKEN_KEY);
    return null;
  }
  return token;
}

export function setAdminToken(token: string) {
  sessionStorage.setItem(TOKEN_KEY, token);
}

export function clearAdminToken() {
  sessionStorage.removeItem(TOKEN_KEY);
}

async function request<T>(path: string, options: RequestInit = {}, auth = false): Promise<T> {
  const headers = new Headers(options.headers);
  if (!headers.has('Content-Type') && options.body) headers.set('Content-Type', 'application/json');
  if (auth) {
    const token = getAdminToken();
    if (token) headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}${path}`, { ...options, headers });
  const text = await response.text();
  let body: any = null;
  try { body = text ? JSON.parse(text) : null; } catch { body = null; }

  if (!response.ok) {
    const error: any = new Error(body?.error || `HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return body as T;
}

export type BootstrapResponse = {
  collections: Record<string, any>;
  messages: any[];
};

export const api = {
  bootstrap: () => request<BootstrapResponse>('/bootstrap'),
  login: async (username: string, password: string) => {
    const result = await request<{ token: string; expiresAt: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    });
    setAdminToken(result.token);
    return result;
  },
  logout: () => clearAdminToken(),
  saveCollection: (collection: string, data: unknown) =>
    request(`/collections/${encodeURIComponent(collection)}`, {
      method: 'PUT',
      body: JSON.stringify({ data })
    }, true),
  seed: (collections: Record<string, any>) =>
    request('/admin/seed', { method: 'POST', body: JSON.stringify({ collections }) }, true),
  migrateLegacy: () =>
    request('/admin/migrate-legacy', { method: 'POST' }, true),
  addMessage: (data: unknown) =>
    request('/messages', { method: 'POST', body: JSON.stringify(data) }),
  updateMessageStatus: (id: string, status: string) =>
    request(`/messages/${encodeURIComponent(id)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    }, true),
  deleteMessage: (id: string) =>
    request(`/messages/${encodeURIComponent(id)}`, { method: 'DELETE' }, true)
};
