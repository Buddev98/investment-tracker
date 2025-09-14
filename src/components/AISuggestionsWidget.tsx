import React, { useEffect, useState } from 'react';
import { Holding } from '../types';

interface Suggestion {
  message: string;
  type: 'buy' | 'sell' | 'hold' | 'info';
}

async function fetchAISuggestions(holdings: Holding[]): Promise<Suggestion[]> {
  // For demo, send holdings to backend AI endpoint
  const res = await fetch('/api/ai/suggestions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ holdings }),
  });
  if (!res.ok) throw new Error('Failed to fetch AI suggestions');
  return res.json();
}

const typeColor = {
  buy: 'text-green-600',
  sell: 'text-red-600',
  hold: 'text-yellow-600',
  info: 'text-blue-600',
};

const typeLabel = {
  buy: 'Buy',
  sell: 'Sell',
  hold: 'Hold',
  info: 'Info',
};

type Props = {
  holdings: Holding[];
};

const AISuggestionsWidget: React.FC<Props> = ({ holdings }) => {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        if (holdings.length === 0) return;
        const ai = await fetchAISuggestions(holdings);
        if (isMounted) setSuggestions(ai);
      } catch (e: any) {
        if (isMounted) setError(e.message || 'Failed to load suggestions');
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    load();
    return () => { isMounted = false; };
  }, [holdings]);

  if (loading) return <div className="text-center">Loading AI suggestions...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!suggestions.length) return <div className="text-center">No suggestions available.</div>;

  return (
    <div className="bg-white rounded shadow p-4 mt-6">
      <h2 className="text-lg font-semibold mb-2">AI Investment Suggestions</h2>
      <ul>
        {suggestions.map((s, idx) => (
          <li key={idx} className={`mb-2 ${typeColor[s.type]}`}>
            <span className="font-bold mr-2">{typeLabel[s.type]}:</span> {s.message}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AISuggestionsWidget;
