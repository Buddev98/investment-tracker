import React, { useMemo } from 'react';
import { Holding } from '../types';

function calculateConcentration(holdings: Holding[]) {
  const total = holdings.reduce((sum, h) => sum + h.quantity * h.avgBuyPrice, 0);
  if (total === 0) return [];
  return holdings.map(h => ({
    symbol: h.symbol,
    value: (h.quantity * h.avgBuyPrice) / total,
  }));
}

function calculateHerfindahlIndex(concentration: { value: number }[]) {
  // Herfindahl-Hirschman Index (HHI): sum of squares of portfolio weights
  return concentration.reduce((sum, c) => sum + c.value * c.value, 0);
}

function getRiskLevel(hhi: number) {
  if (hhi < 0.10) return { level: 'Highly Diversified', color: 'green' };
  if (hhi < 0.18) return { level: 'Moderately Diversified', color: 'yellow' };
  return { level: 'Concentrated', color: 'red' };
}

type Props = {
  holdings: Holding[];
};

const RiskDiversification: React.FC<Props> = ({ holdings }) => {
  const concentration = useMemo(() => calculateConcentration(holdings), [holdings]);
  const hhi = useMemo(() => calculateHerfindahlIndex(concentration), [concentration]);
  const risk = useMemo(() => getRiskLevel(hhi), [hhi]);

  return (
    <div className="bg-white rounded shadow p-4 mt-6">
      <h2 className="text-lg font-semibold mb-2">Risk & Diversification</h2>
      <div className="mb-2">Herfindahl Index: <span className="font-mono">{hhi.toFixed(3)}</span></div>
      <div className={`font-bold text-${risk.color}-600`}>Portfolio is: {risk.level}</div>
      <div className="mt-2 text-sm text-gray-500">
        {risk.level === 'Highly Diversified' && 'Your portfolio is well diversified across holdings.'}
        {risk.level === 'Moderately Diversified' && 'Your portfolio has moderate concentration risk.'}
        {risk.level === 'Concentrated' && 'Your portfolio is concentrated in a few holdings. Consider diversifying.'}
      </div>
    </div>
  );
};

export default RiskDiversification;
