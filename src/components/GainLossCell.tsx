import React, { useEffect, useState } from 'react';
import { getLivePrice } from '../services/stocks';

interface Props {
  symbol: string;
  buyPrice: number;
  quantity: number;
}

const GainLossCell: React.FC<Props> = ({ symbol, buyPrice, quantity }) => {
  const [current, setCurrent] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const fetchPrice = async () => {
      setLoading(true);
      try {
        const p = await getLivePrice(symbol);
        if (mounted) setCurrent(p);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchPrice();
    const interval = setInterval(fetchPrice, 10000);
    return () => { mounted = false; clearInterval(interval); };
  }, [symbol]);

  if (loading || current === null) return <span className="text-gray-400">...</span>;
  const gain = (current - buyPrice) * quantity;
  const percent = ((current - buyPrice) / buyPrice) * 100;
  const color = gain > 0 ? 'text-green-600' : gain < 0 ? 'text-red-600' : 'text-gray-600';
  return (
    <span className={color}>
      {gain >= 0 ? '+' : ''}₹{gain.toFixed(2)} ({percent >= 0 ? '+' : ''}{percent.toFixed(2)}%)
    </span>
  );
};

export default GainLossCell;
