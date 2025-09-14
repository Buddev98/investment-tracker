import React, { useEffect, useState } from 'react';
import { getLivePrice } from '../services/stocks';

interface Props {
  symbol: string;
}

const LivePrice: React.FC<Props> = ({ symbol }) => {
  const [price, setPrice] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    const fetchPrice = async () => {
      setLoading(true);
      setError('');
      try {
        const p = await getLivePrice(symbol);
        if (mounted) setPrice(p);
      } catch (err: any) {
        if (mounted) setError(err.message || 'Failed to fetch price');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchPrice();
    const interval = setInterval(fetchPrice, 10000); // refresh every 10s
    return () => { mounted = false; clearInterval(interval); };
  }, [symbol]);

  if (loading) return <span className="text-gray-400">Loading...</span>;
  if (error) return <span className="text-red-500">{error}</span>;
  return <span className="font-semibold text-green-700">₹{price?.toFixed(2)}</span>;
};

export default LivePrice;
