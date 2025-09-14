export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export async function login(email: string, password: string) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error((await res.json()).message || 'Login failed');
  return res.json();
}

export async function signup(name: string, email: string, password: string, riskProfile: string) {
  const res = await fetch(`${API_URL}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password, riskProfile }),
  });
  if (!res.ok) throw new Error((await res.json()).message || 'Signup failed');
  return res.json();
}
