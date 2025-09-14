import React, { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getFundamentals } from '../services/fundamentals';
import { Holding } from '../types';

const COLORS = [
  '#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A28CFF', '#FF6699', '#33CC99', '#FF6666', '#FFCC00', '#66CCCC'
];

type SectorData = {
  sector: string;
  value: number;
};

type Props = {
  holdings: Holding[];
};

const SectorBreakdown: React.FC<Props> = ({ holdings }) => {
  const [data, setData] = useState<SectorData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function fetchSectors() {
      setLoading(true);
      setError(null);
      const sectorMap: Record<string, number> = {};
      try {
        for (const h of holdings) {
          const fundamentals = await getFundamentals(h.symbol);
          const sector = fundamentals.sector || 'Unknown';
          sectorMap[sector] = (sectorMap[sector] || 0) + h.quantity * h.avgBuyPrice;
        }
        if (isMounted) {
          setData(Object.entries(sectorMap).map(([sector, value]) => ({ sector, value })));
        }
      } catch (e: any) {
        if (isMounted) setError(e.message || 'Failed to load sector data');
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    if (holdings.length > 0) fetchSectors();
    else setData([]);
    return () => { isMounted = false; };
  }, [holdings]);

  if (loading) return <div className="text-center">Loading sector breakdown...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!data.length) return <div className="text-center">No sector data available.</div>;

  return (
    <div className="bg-white rounded shadow p-4 mt-6">
      <h2 className="text-lg font-semibold mb-2">Sector Allocation</h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="sector"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >
            {data.map((entry, idx) => (
              <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value: number) => `₹${value.toLocaleString()}`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SectorBreakdown;
