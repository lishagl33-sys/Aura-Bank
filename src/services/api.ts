// Resilient API Client with offline queueing support
const BASE_URL = '/api';

export async function apiRequest<T = any>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('aura_auth_token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'x-device-fingerprint': localStorage.getItem('aura_device_id') || 'aura-web-simulator-1',
    'x-client-timestamp': new Date().toISOString(),
    ...(options.headers as Record<string, string> || {})
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error?.message || `Request failed with status ${res.status}`);
    }

    return data;
  } catch (err: any) {
    // Check if network failure occurred
    if (!navigator.onLine || err.name === 'TypeError') {
      console.warn(`[Aura API] Network offline during ${endpoint}. Using offline resilience mode.`);
      throw new Error('OFFLINE_NETWORK_ERROR');
    }
    throw err;
  }
}