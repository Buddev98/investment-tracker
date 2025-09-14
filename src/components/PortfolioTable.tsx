import { Holding } from '../types';
import LivePrice from './LivePrice';
import GainLossCell from './GainLossCell';

interface Props {
  holdings: Holding[];
  onEdit: (holding: Holding) => void;
  onDelete: (holdingId: string) => void;
}

const PortfolioTable: React.FC<Props> = ({ holdings, onEdit, onDelete }) => {
  // Map legacy fields to unified Holding type for display
  const mappedHoldings = holdings.map(h => ({
    ...h,
    symbol: h.symbol || h.stock,
    avgBuyPrice: h.avgBuyPrice ?? h.buyPrice,
    buyDate: h.buyDate || h.date || '',
  }));
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border rounded">
      <thead>
        <tr>
          <th className="px-4 py-2 border">Stock</th>
          <th className="px-4 py-2 border">Live Price</th>
          <th className="px-4 py-2 border">Gain/Loss</th>
          <th className="px-4 py-2 border">Quantity</th>
          <th className="px-4 py-2 border">Buy Price</th>
          <th className="px-4 py-2 border">Buy Date</th>
          <th className="px-4 py-2 border">Actions</th>
        </tr>
      </thead>
      <tbody>
        {holdings.length === 0 ? (
          <tr>
            <td colSpan={7} className="text-center text-gray-400 py-4">No holdings yet.</td>
          </tr>
        ) : (
            mappedHoldings.map(h => (
            <tr key={h._id}>
                <td className="px-4 py-2 border font-mono">{h.symbol}</td>
                <td className="px-4 py-2 border"><LivePrice symbol={h.symbol} /></td>
                <td className="px-4 py-2 border">{h.quantity}</td>
                <td className="px-4 py-2 border">₹{h.avgBuyPrice.toFixed(2)}</td>
                <td className="px-4 py-2 border"><GainLossCell symbol={h.symbol} buyPrice={h.avgBuyPrice} quantity={h.quantity} /></td>
                <td className="px-4 py-2 border">{new Date(h.buyDate).toLocaleDateString()}</td>
                <td className="px-4 py-2 border flex gap-2 justify-center">
                  <button className="text-blue-600 hover:underline" onClick={() => onEdit(h)}>Edit</button>
                  <button className="text-red-500 hover:underline" onClick={() => onDelete(h._id)}>Delete</button>
                </td>
            </tr>
          ))
        )}
      </tbody>

    </table>
  </div>
  );
}

export default PortfolioTable;
