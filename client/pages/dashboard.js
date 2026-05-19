import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import PriceTicker from '../components/dashboard/PriceTicker';
import CandlestickChart from '../components/dashboard/CandlestickChart';
import Watchlist from '../components/dashboard/Watchlist';
import TradePanel from '../components/trading/TradePanel';
import TradeHistory from '../components/trading/TradeHistory';
import PortfolioStats from '../components/dashboard/PortfolioStats';
import { PageLoader } from '../components/common/LoadingSpinner';
import api from '../utils/api';

export default function Dashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [selectedSymbol, setSelectedSymbol] = useState('BTCUSDT');
  const [summary, setSummary] = useState(null);
  const [tradeRefresh, setTradeRefresh] = useState(0);

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [user, loading]);

  useEffect(() => {
    if (user) {
      api.get('/portfolio/summary')
        .then(res => setSummary(res.data.summary))
        .catch(() => {});
    }
  }, [user, tradeRefresh]);

  const handleTrade = () => setTradeRefresh(n => n + 1);

  if (loading) return <PageLoader />;
  if (!user) return null;

  return (
    <div className="bg-dark-900 min-h-screen">
      <Navbar />
      <div className="flex pt-14">
        <Sidebar />
        <main className="flex-1 ml-16 md:ml-56 p-4 md:p-6 min-h-screen overflow-x-hidden">

          {/* Portfolio Stats */}
          <div className="mb-5">
            <PortfolioStats summary={summary} />
          </div>

          {/* Price Ticker */}
          <div className="mb-5">
            <PriceTicker symbol={selectedSymbol} />
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-5 mb-5">
            {/* Chart - 3 cols */}
            <div className="xl:col-span-3 h-[420px]">
              <CandlestickChart symbol={selectedSymbol} />
            </div>
            {/* Watchlist - 1 col */}
            <div className="h-[420px]">
              <Watchlist selectedSymbol={selectedSymbol} onSelectSymbol={setSelectedSymbol} />
            </div>
          </div>

          {/* Trade Panel + History */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-1">
              <TradePanel symbol={selectedSymbol} onTrade={handleTrade} />
            </div>
            <div className="lg:col-span-2">
              <TradeHistory refresh={tradeRefresh} />
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
