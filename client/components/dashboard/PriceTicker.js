import { useBinancePrice } from '../../hooks/useBinance';
import { formatPrice, formatPercent, formatVolume, getPriceClass } from '../../utils/format';
import { FiArrowUp, FiArrowDown } from 'react-icons/fi';

export default function PriceTicker({ symbol = 'BTCUSDT' }) {
  const { price, prevPrice, ticker } = useBinancePrice(symbol);
  const isUp = price >= (prevPrice || price);
  const changeClass = ticker ? getPriceClass(ticker.change) : 'price-neutral';

  return (
    <div className="card">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-gray-400 text-sm font-medium">{symbol}</span>
            <span className="text-xs bg-dark-600 text-gray-400 px-2 py-0.5 rounded">LIVE</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className={`text-3xl font-bold transition-colors duration-300 ${isUp ? 'text-brand-green' : 'text-brand-red'}`}>
              ${formatPrice(price)}
            </span>
            {ticker && (
              <span className={`flex items-center gap-1 text-sm font-medium ${changeClass}`}>
                {ticker.change >= 0 ? <FiArrowUp /> : <FiArrowDown />}
                {formatPercent(ticker.change)}
              </span>
            )}
          </div>
          {ticker && (
            <p className={`text-sm mt-0.5 ${changeClass}`}>
              {ticker.changeAmt >= 0 ? '+' : ''}{formatPrice(ticker.changeAmt)} today
            </p>
          )}
        </div>
        <div className="hidden sm:grid grid-cols-2 gap-x-6 gap-y-1 text-right">
          <div>
            <p className="text-xs text-gray-400">24h High</p>
            <p className="text-sm font-medium text-white">${formatPrice(ticker?.high)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">24h Low</p>
            <p className="text-sm font-medium text-white">${formatPrice(ticker?.low)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Volume</p>
            <p className="text-sm font-medium text-white">{formatVolume(ticker?.volume)} BTC</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Status</p>
            <p className="text-sm font-medium text-brand-green">● Live</p>
          </div>
        </div>
      </div>
    </div>
  );
}
