import Link from 'next/link';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { FiActivity, FiTrendingUp, FiShield, FiZap } from 'react-icons/fi';

export default function Home() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) router.push('/dashboard');
  }, [user]);

  return (
    <div className="min-h-screen bg-dark-900 flex flex-col">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-4 border-b border-dark-400">
        <div className="flex items-center gap-2">
          <FiActivity className="text-brand-primary text-2xl" />
          <span className="text-white font-bold text-xl">PaperTrade</span>
        </div>
        <div className="flex gap-3">
          <Link href="/login" className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors">Log In</Link>
          <Link href="/register" className="btn-primary text-sm">Get Started</Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20">
        <div className="inline-flex items-center gap-2 bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs px-3 py-1.5 rounded-full mb-6">
          <span className="w-2 h-2 bg-brand-primary rounded-full animate-pulse" />
          Live Binance Data • Paper Trading
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Trade Crypto Without<br />
          <span className="text-brand-primary">Risking Real Money</span>
        </h1>

        <p className="text-gray-400 text-lg max-w-xl mb-10 leading-relaxed">
          Practice crypto trading with $10,000 virtual balance. Live charts, real prices, zero risk.
          Built for traders who want to learn before they earn.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/register" className="btn-primary px-8 py-3 text-base">Start Trading Free</Link>
          <Link href="/login" className="px-8 py-3 text-base border border-dark-400 text-gray-300 rounded-lg hover:border-gray-500 hover:text-white transition-colors">
            Sign In
          </Link>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-20 max-w-3xl w-full">
          {[
            { icon: FiZap, title: 'Live Prices', desc: 'Real-time Binance WebSocket data for accurate trading simulation', color: 'text-brand-primary' },
            { icon: FiTrendingUp, title: 'Pro Charts', desc: 'TradingView-style candlestick charts with multiple timeframes', color: 'text-brand-blue' },
            { icon: FiShield, title: 'Zero Risk', desc: 'Start with $10,000 virtual balance. Practice without losing money', color: 'text-brand-green' }
          ].map(({ icon: Icon, title, desc, color }) => (
            <div key={title} className="card text-left hover:border-dark-300 transition-colors">
              <Icon className={`${color} text-2xl mb-3`} />
              <h3 className="text-white font-semibold mb-1">{title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
