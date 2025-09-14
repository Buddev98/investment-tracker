import { API_URL } from './auth';

export async function getLivePrice(symbol: string) {
  const res = await fetch(`${API_URL}/stocks/price?symbol=${encodeURIComponent(symbol)}`);
  if (!res.ok) throw new Error((await res.json()).message || 'Failed to fetch price');
  return (await res.json()).price;
}
