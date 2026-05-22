const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

async function request(path, { method = 'GET', body, headers = {} } = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const finalHeaders = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...headers,
  };

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: finalHeaders,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.error || `Request failed: ${res.status}`);
  }

  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  signup: (email, password) =>
    request('/auth/signup', { method: 'POST', body: { email, password } }),

  login: (email, password) =>
    request('/auth/login', { method: 'POST', body: { email, password } }),

  listChats: () => request('/chats'),

  createChat: () => request('/chats', { method: 'POST' }),

  deleteChat: (chatId) => request(`/chats/${chatId}`, { method: 'DELETE' }),

  listMessages: (chatId) => request(`/chats/${chatId}/messages`),

  sendMessage: (chatId, content) =>
    request(`/chats/${chatId}/messages`, { method: 'POST', body: { content } }),
};
