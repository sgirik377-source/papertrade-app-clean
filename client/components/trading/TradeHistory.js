import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { formatPrice, formatCurrency, formatDate, getPriceClass } from '../../utils/format';
import LoadingSpinner from '../common/LoadingSpinner';

export default function TradeHistory({ refresh }) {
  const [trades, setTrades] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get('/trades/history');
        setTrades(res.data.trades || []);
      } catch {}
      finally { setLoading(false); }
    };
    fetch();
  }, [refresh]);

  if (loading) return <div className="card flex items-center justify-center h-32"><LoadingSpinner size="sm" /></div>;

  return (
    <div className="card">
      <h3 className="text-white font-semibold mb-4">Recent Trades</h3>
      {trades.length === 0 ? (
        <p className="text-gray-400 text-sm text-center py-6">No trades yet. Place your first order!</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-400 border-b border-dark-400">
                <th className="text-left py-2 pr-4">Symbol</th>
                <th className="text-left py-2 pr-4">Type</th>
                <th className="text-right py-2 pr-4">Price</th>
                <th className="text-right py-2 pr-4">Qty</th>
                <th className="text-right py-2 pr-4">Total</th>
                <th className="text-right py-2 pr-4">P&L</th>
                <th className="text-right py-2">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-400">
              {trades.map(trade => (
                <tr key={trade._id} className="hover:bg-dark-600 transition-colors">
                  <td className="py-2.5 pr-4 font-medium text-white">{trade.symbol}</td>
                  <td className="py-2.5 pr-4">
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                      trade.type === 'BUY' ? 'bg-brand-green/20 text-brand-green' : 'bg-brand-red/20 text-brand-red'
                    }`}>{trade.type}</span>
                  </td>
                  <td className="py-2.5 pr-4 text-right text-gray-300">${formatPrice(trade.price)}</td>
                  <td className="py-2.5 pr-4 text-right text-gray-300">{trade.quantity?.toFixed(5)}</td>
                  <td className="py-2.5 pr-4 text-right text-gray-300">{formatCurrency(trade.total)}</td>
                  <td className={`py-2.5 pr-4 text-right font-medium ${trade.pnl ? getPriceClass(trade.pnl) : 'text-gray-500'}`}>
                    {trade.pnl ? `${trade.pnl >= 0 ? '+' : ''}${formatCurrency(trade.pnl)}` : '—'}
                  </td>
                  <td className="py-2.5 text-right text-gray-400 text-xs">{formatDate(trade.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
