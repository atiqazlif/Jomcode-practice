// Helper untuk hantar request JSON ke FastAPI backend melalui Vite proxy (/api).
export async function api(path = '', options = {}, token = '') {
  const headers = { ...options.headers };
  if (options.body) headers['Content-Type'] = 'application/json';
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const response = await fetch(`${import.meta.env.VITE_API_URL || '/api'}${path}`, { ...options, headers });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    const detail = payload.detail;
    const message =
      typeof detail === 'string'
        ? detail
        : Array.isArray(detail)
        ? detail.map((item) => item.msg).join('; ')
        : `HTTP ${response.status}`;
    throw new Error(message);
  }
  return response.status === 204 ? null : response.json();
}
