import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import { useBinancePrice } from '../../hooks/useBinance';
import { formatCurrency, formatPrice } from '../../utils/format';
import toast from 'react-hot-toast';

export default function TradePanel({ symbol = 'BTCUSDT', onTrade }) {
  const { user, updateBalance } = useAuth();
  const { price } = useBinancePrice(symbol);
  const [side, setSide] = useState('BUY');
  const [quantity, setQuantity] = useState('');
  const [loading, setLoading] = useState(false);

  const total = quantity && price ? (parseFloat(quantity) * price).toFixed(2) : 0;

  const setPercent = (pct) => {
    if (!price || !user) return;
    if (side === 'BUY') {
      const affordable = (user.balance * pct) / price;
      setQuantity(affordable.toFixed(5));
    }
  };

  const handleTrade = async () => {
    if (!quantity || !price) return toast.error('Enter a quantity');
    if (parseFloat(quantity) <= 0) return toast.error('Invalid quantity');
    setLoading(true);
    try {
      const endpoint = side === 'BUY' ? '/trades/buy' : '/trades/sell';
      const res = await api.post(endpoint, {
        symbol,
        quantity: parseFloat(quantity),
        price
      });
      updateBalance(res.data.newBalance);
      toast.success(`${side} order executed!`);
      setQuantity('');
      onTrade?.();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Trade failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3 className="text-white font-semibold mb-4">Place Order</h3>

      {/* Buy/Sell Toggle */}
      <div className="flex rounded-lg overflow-hidden border border-dark-400 mb-4">
        <button onClick={() => setSide('BUY')}
          className={`flex-1 py-2.5 text-sm font-semibold transition-colors ${
            side === 'BUY' ? 'bg-brand-green text-white' : 'text-gray-400 hover:text-white'
          }`}>Buy</button>
        <button onClick={() => setSide('SELL')}
          className={`flex-1 py-2.5 text-sm font-semibold transition-colors ${
            side === 'SELL' ? 'bg-brand-red text-white' : 'text-gray-400 hover:text-white'
          }`}>Sell</button>
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-xs text-gray-400 mb-1 block">Market Price</label>
          <div className="input-field text-brand-primary font-semibold cursor-not-allowed">
            ${formatPrice(price)}
          </div>
        </div>

        <div>
          <label className="text-xs text-gray-400 mb-1 block">Quantity ({symbol.replace('USDT', '')})</label>
          <input
            type="number"
            value={quantity}
            onChange={e => setQuantity(e.target.value)}
            placeholder="0.00000"
            min="0"
            step="0.00001"
            className="input-field"
          />
        </div>

        {side === 'BUY' && (
          <div className="flex gap-2">
            {[25, 50, 75, 100].map(pct => (
              <button key={pct} onClick={() => setPercent(pct / 100)}
                className="flex-1 text-xs py-1 bg-dark-600 hover:bg-dark-400 text-gray-300 rounded transition-colors">
                {pct}%
              </button>
            ))}
          </div>
        )}

        <div className="bg-dark-600 rounded-lg p-3 flex justify-between text-sm">
          <span className="text-gray-400">Total</span>
          <span className="text-white font-semibold">${total}</span>
        </div>

        <div className="bg-dark-600 rounded-lg p-3 flex justify-between text-sm">
          <span className="text-gray-400">Available</span>
          <span className="text-brand-primary font-semibold">{formatCurrency(user?.balance)}</span>
        </div>

        <button
          onClick={handleTrade}
          disabled={loading || !quantity || !price}
          className={`w-full py-3 rounded-lg font-semibold text-sm transition-all ${
            side === 'BUY'
              ? 'bg-brand-green text-white hover:opacity-90 disabled:opacity-50'
              : 'bg-brand-red text-white hover:opacity-90 disabled:opacity-50'
          } disabled:cursor-not-allowed`}>
          {loading ? 'Processing...' : `${side} ${symbol.replace('USDT', '')}`}
        </button>
      </div>
    </div>
  );
}
