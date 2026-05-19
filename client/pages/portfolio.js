import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import PortfolioStats from '../components/dashboard/PortfolioStats';
import TradeHistory from '../components/trading/TradeHistory';
import { PageLoader } from '../components/common/LoadingSpinner';
import { formatPrice, formatCurrency, formatPercent, getPriceClass } from '../utils/format';
import api from '../utils/api';
import { useBinancePrice } from '../hooks/useBinance';

function HoldingRow({ holding }) {
  const { price } = useBinancePrice(holding.symbol);
  const currentValue = price ? price * holding.quantity : 0;
  const pnl = price ? (price - holding.avgBuyPrice) * holding.quantity : 0;
  const pnlPct = ((price - holding.avgBuyPrice) / holding.avgBuyPrice) * 100;

  return (
    <tr className="border-b border-dark-400 hover:bg-dark-600 transition-colors">
      <td className="py-3 pr-4">
        <div>
          <p className="text-white font-semibold">{holding.symbol.replace('USDT', '')}</p>
          <p className="text-xs text-gray-400">{holding.symbol}</p>
        </div>
      </td>
      <td className="py-3 pr-4 text-right text-gray-300">{holding.quantity?.toFixed(5)}</td>
      <td className="py-3 pr-4 text-right text-gray-300">${formatPrice(holding.avgBuyPrice)}</td>
      <td className="py-3 pr-4 text-right text-white">${formatPrice(price)}</td>
      <td className="py-3 pr-4 text-right text-white">{formatCurrency(currentValue)}</td>
      <td className={`py-3 pr-4 text-right font-medium ${getPriceClass(pnl)}`}>
        {pnl ? `${pnl >= 0 ? '+' : ''}${formatCurrency(pnl)}` : '—'}
        {pnlPct ? <span className="block text-xs">{formatPercent(pnlPct)}</span> : null}
      </td>
    </tr>
  );
}

export default function Portfolio() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [portfolio, setPortfolio] = useState(null);
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [user, loading]);

  useEffect(() => {
    if (user) {
      api.get('/portfolio').then(res => setPortfolio(res.data.portfolio)).catch(() => {});
      api.get('/portfolio/summary').then(res => setSummary(res.data.summary)).catch(() => {});
    }
  }, [user]);

  if (loading) return <PageLoader />;
  if (!user) return null;

  return (
    <div className="bg-dark-900 min-h-screen">
      <Navbar />
      <div className="flex pt-14">
        <Sidebar />
        <main className="flex-1 ml-16 md:ml-56 p-4 md:p-6">

          <div className="mb-6">
            <h1 className="text-xl font-bold text-white">Portfolio</h1>
            <p className="text-gray-400 text-sm">Your positions and trading history</p>
          </div>

          <div className="mb-6">
            <PortfolioStats summary={summary} />
          </div>

          {/* Holdings */}
          <div className="card mb-6">
            <h2 className="text-white font-semibold mb-4">Open Positions</h2>
            {portfolio?.holdings?.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-gray-400 border-b border-dark-400">
                      <th className="text-left py-2 pr-4">Asset</th>
                      <th className="text-right py-2 pr-4">Quantity</th>
                      <th className="text-right py-2 pr-4">Avg Buy</th>
                      <th className="text-right py-2 pr-4">Current Price</th>
                      <th className="text-right py-2 pr-4">Value</th>
                      <th className="text-right py-2 pr-4">P&L</th>
                    </tr>
                  </thead>
                  <tbody>
                    {portfolio.holdings.map(h => <HoldingRow key={h.symbol} holding={h} />)}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-400 text-sm">No open positions</p>
                <p className="text-gray-500 text-xs mt-1">Go to the dashboard to start trading</p>
              </div>
            )}
          </div>

          <TradeHistory />
        </main>
      </div>
    </div>
  );
}
