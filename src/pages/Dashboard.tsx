import AISuggestionsWidget from '../components/AISuggestionsWidget';
import { Holding } from '../types';
import NewsSentimentWidget from '../components/NewsSentimentWidget';

import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import PortfolioTable from '../components/PortfolioTable';
import PortfolioChart from '../components/PortfolioChart';
import SectorBreakdown from '../components/SectorBreakdown';
import RiskDiversification from '../components/RiskDiversification';
import { getPortfolio, addHolding, editHolding, removeHolding } from '../services/portfolio';

const Dashboard: React.FC = () => {
  const { user, token, logout } = useAuth();
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState<{ stock: string; quantity: string; buyPrice: string; buyDate: string }>({ stock: '', quantity: '', buyPrice: '', buyDate: '' });
  const [editId, setEditId] = useState<string | null>(null);

  const fetchPortfolio = async () => {
    if (!token) return;
    setLoading(true);
    setError('');
    try {
      const data = await getPortfolio(token);
      setHoldings(data.holdings || []);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch portfolio');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPortfolio(); }, [token]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    try {
      if (editId) {
        await editHolding(token, editId, {
          stock: form.stock,
          quantity: Number(form.quantity),
          buyPrice: Number(form.buyPrice),
          buyDate: form.buyDate,
        });
      } else {
        await addHolding(token, {
          stock: form.stock,
          quantity: Number(form.quantity),
          buyPrice: Number(form.buyPrice),
          buyDate: form.buyDate,
        });
      }
      setForm({ stock: '', quantity: '', buyPrice: '', buyDate: '' });
      setEditId(null);
      fetchPortfolio();
    } catch (err: any) {
      setError(err.message || 'Failed to save holding');
    }
  };

  const handleEdit = (h: Holding) => {
    setForm({ stock: h.stock, quantity: String(h.quantity), buyPrice: String(h.buyPrice), buyDate: h.buyDate.slice(0, 10) });
    setEditId(h._id);
  };

  const handleDelete = async (id: string) => {
    if (!token) return;
    try {
      await removeHolding(token, id);
      fetchPortfolio();
    } catch (err: any) {
      setError(err.message || 'Failed to delete holding');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-8">
      <div className="w-full max-w-2xl bg-white rounded shadow p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-blue-700">Welcome, {user?.name}</h2>
          <button onClick={logout} className="text-sm text-red-500 hover:underline">Logout</button>
        </div>
        <div className="text-gray-600 mb-2">Role: <span className="font-semibold">{user?.role}</span></div>
        <div className="text-gray-600 mb-2">Risk Profile: <span className="font-semibold capitalize">{user?.riskProfile}</span></div>
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-2">Your Portfolio</h3>
          {error && <div className="mb-2 text-red-500 text-sm">{error}</div>}
          <form onSubmit={handleSubmit} className="flex flex-wrap gap-2 mb-4 items-end">
            <input name="stock" value={form.stock} onChange={handleChange} placeholder="Stock Symbol" className="border px-2 py-1 rounded w-24" required />
            <input name="quantity" value={form.quantity} onChange={handleChange} placeholder="Qty" type="number" className="border px-2 py-1 rounded w-20" required />
            <input name="buyPrice" value={form.buyPrice} onChange={handleChange} placeholder="Buy Price" type="number" className="border px-2 py-1 rounded w-24" required />
            <input name="buyDate" value={form.buyDate} onChange={handleChange} placeholder="Buy Date" type="date" className="border px-2 py-1 rounded w-36" required />
            <button type="submit" className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 transition">{editId ? 'Update' : 'Add'}</button>
            {editId && <button type="button" onClick={() => { setEditId(null); setForm({ stock: '', quantity: '', buyPrice: '', buyDate: '' }); }} className="ml-2 text-gray-500 hover:underline">Cancel</button>}
          </form>
          {loading ? (
            <div className="text-center text-gray-400">Loading...</div>
          ) : (
            <>
              <PortfolioTable holdings={holdings} onEdit={handleEdit} onDelete={handleDelete} />
              <div className="mt-6">
                <PortfolioChart holdings={holdings} />
                <SectorBreakdown holdings={holdings} />
                <RiskDiversification holdings={holdings} />
                <NewsSentimentWidget holdings={holdings} />
                <AISuggestionsWidget holdings={holdings} />
              </div>
            </>
          )}
        </div>
      </div>
      <footer className="mt-8 text-gray-400 text-xs">&copy; {new Date().getFullYear()} StockSage India</footer>
    </div>
  );
};

export default Dashboard;
