import { useAppStore } from '../store/useAppStore';

const BASE_URL = 'http://localhost:3001/api';

export async function fetchApi(endpoint: string, options: RequestInit = {}) {
  const token = useAppStore.getState().token;
  
  // `fetch` accepts `HeadersInit`, but we need to set `Authorization` dynamically.
  // Using a loose type keeps TypeScript happy while remaining runtime-safe.
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as any) || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    let data;
    try {
      data = await res.json();
    } catch (e) {
      data = null;
    }

    if (!res.ok) {
      const errMsg = (data && data.message) ? data.message : `Request failed with status ${res.status}`;
      throw new Error(errMsg);
    }

    return data;
  } catch (err: any) {
    console.error(`API Error on ${endpoint}:`, err);
    throw err;
  }
}
