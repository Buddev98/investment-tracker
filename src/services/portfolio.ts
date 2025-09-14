import { API_URL } from './auth';

export async function getPortfolio(token: string) {
  const res = await fetch(`${API_URL}/portfolio`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error((await res.json()).message || 'Failed to fetch portfolio');
  return res.json();
}

export async function addHolding(token: string, data: { stock: string; quantity: number; buyPrice: number; buyDate: string }) {
  const res = await fetch(`${API_URL}/portfolio/holding`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error((await res.json()).message || 'Failed to add holding');
  return res.json();
}

export async function editHolding(token: string, holdingId: string, data: { stock?: string; quantity?: number; buyPrice?: number; buyDate?: string }) {
  const res = await fetch(`${API_URL}/portfolio/holding/${holdingId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error((await res.json()).message || 'Failed to edit holding');
  return res.json();
}

export async function removeHolding(token: string, holdingId: string) {
  const res = await fetch(`${API_URL}/portfolio/holding/${holdingId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error((await res.json()).message || 'Failed to remove holding');
  return res.json();
}
