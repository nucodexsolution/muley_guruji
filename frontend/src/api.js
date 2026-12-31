const API_BASE = import.meta.env.VITE_API_URL || '/api';

export async function apiGet(path, token) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${path}`, { headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || data.detail || 'Request failed');
  return data;
}

export async function apiSend(path, method, body, token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || data.detail || 'Request failed');
  return data;
}

export function buildWhatsAppUrl(number = '919822659451', message = '') {
  const clean = String(number).replace(/[^\d]/g, '') || '919822659451';
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}
