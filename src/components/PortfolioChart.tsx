import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Holding } from './PortfolioTable';

interface Props {
  holdings: Holding[];
}

const PortfolioChart: React.FC<Props> = ({ holdings }) => {
  const data = holdings.map(h => ({
    stock: h.stock,
    value: h.quantity * h.buyPrice,
  }));

  return (
    <div className="w-full h-64 bg-white rounded shadow p-4">
      <h4 className="text-md font-semibold mb-2">Portfolio Value by Stock</h4>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="stock" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#2563eb" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PortfolioChart;
