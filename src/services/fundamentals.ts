import { API_URL } from './auth';

export async function getFundamentals(symbol: string) {
  const res = await fetch(`${API_URL}/history/fundamentals?symbol=${encodeURIComponent(symbol)}`);
  if (!res.ok) throw new Error((await res.json()).message || 'Failed to fetch fundamentals');
  return res.json();
}
