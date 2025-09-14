import React, { useEffect, useState } from 'react';
import { Holding } from '../types';

interface NewsItem {
  title: string;
  url: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  summary: string;
  source: string;
  date: string;
}

async function fetchNews(symbol: string): Promise<NewsItem[]> {
  const res = await fetch(`/api/news?symbol=${encodeURIComponent(symbol)}`);
  if (!res.ok) throw new Error('Failed to fetch news');
  return res.json();
}

const sentimentColor = {
  positive: 'text-green-600',
  neutral: 'text-gray-600',
  negative: 'text-red-600',
};

type Props = {
  holdings: Holding[];
};

const NewsSentimentWidget: React.FC<Props> = ({ holdings }) => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        // For demo, just use the first holding's symbol
        if (holdings.length === 0) return;
        const allNews = await fetchNews(holdings[0].symbol);
        if (isMounted) setNews(allNews.slice(0, 5));
      } catch (e: any) {
        if (isMounted) setError(e.message || 'Failed to load news');
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    load();
    return () => { isMounted = false; };
  }, [holdings]);

  if (loading) return <div className="text-center">Loading news...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!news.length) return <div className="text-center">No news available.</div>;

  return (
    <div className="bg-white rounded shadow p-4 mt-6">
      <h2 className="text-lg font-semibold mb-2">Latest News & Sentiment</h2>
      <ul>
        {news.map((item, idx) => (
          <li key={idx} className="mb-3">
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">
              {item.title}
            </a>
            <div className="text-xs text-gray-500">{item.source} &middot; {new Date(item.date).toLocaleDateString()}</div>
            <div className={`text-sm ${sentimentColor[item.sentiment]} mt-1`}>Sentiment: {item.sentiment}</div>
            <div className="text-sm text-gray-700 mt-1">{item.summary}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NewsSentimentWidget;
