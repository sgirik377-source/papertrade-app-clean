import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { formatPrice, formatPercent, getPriceClass } from '../../utils/format';
import LoadingSpinner from '../common/LoadingSpinner';
import { FiSearch } from 'react-icons/fi';

const SYMBOLS = ['BTCUSDT', 'ETHUSDT', 'BNBUSDT', 'SOLUSDT', 'ADAUSDT', 'XRPUSDT', 'DOGEUSDT', 'DOTUSDT'];

export default function Watchlist({ onSelectSymbol, selectedSymbol }) {
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const res = await api.get('/prices');
        setPrices(res.data.prices || []);
      } catch {
        // fallback silently
      } finally {
        setLoading(false);
      }
    };
    fetchPrices();
    const interval = setInterval(fetchPrices, 10000);
    return () => clearInterval(interval);
  }, []);

  const filtered = prices.filter(p =>
    (p && p.symbol
  ? p.symbol.toLowerCase().includes((search || '').toLowerCase())
  : false
)
  );

  return (
    <div className="card h-full flex flex-col">
      <h3 className="text-white font-semibold mb-3">Watchlist</h3>
      <div className="relative mb-3">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search pairs..."
          className="input-field pl-9 text-sm py-2"
        />
      </div>
      {loading ? (
        <div className="flex-1 flex items-center justify-center"><LoadingSpinner size="sm" /></div>
      ) : (
        <div className="flex-1 overflow-y-auto space-y-1 pr-1">
          {filtered.map(item => {
            const changeClass = getPriceClass(item.changePercent);
            const isSelected = item.symbol === selectedSymbol;
            return (
              <button key={item.symbol}
                onClick={() => onSelectSymbol?.(item.symbol)}
                className={`w-full flex items-center justify-between p-2 rounded-lg transition-colors text-left ${
                  isSelected ? 'bg-brand-primary/10 border border-brand-primary/30' : 'hover:bg-dark-600'
                }`}>
                <div>
                  <p className="text-sm font-medium text-white">{item.symbol.replace('USDT', '')}/USDT</p>
                  <p className="text-xs text-gray-400">Vol: {(item.volume / 1000).toFixed(1)}K</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-white">${formatPrice(item.price)}</p>
                  <p className={`text-xs font-medium ${changeClass}`}>{formatPercent(item.changePercent)}</p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
