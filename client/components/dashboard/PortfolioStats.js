import { formatCurrency, formatPercent, getPriceClass } from '../../utils/format';
import { FiDollarSign, FiTrendingUp, FiPackage, FiActivity } from 'react-icons/fi';

export default function PortfolioStats({ summary }) {
  if (!summary) return null;

  const totalValue = summary.cashBalance + summary.totalInvested;
  const startBalance = 10000;
  const totalPnl = totalValue - startBalance + summary.totalRealizedPnl;
  const pnlPercent = ((totalPnl / startBalance) * 100);

  const stats = [
    {
      label: 'Cash Balance',
      value: formatCurrency(summary.cashBalance),
      icon: FiDollarSign,
      color: 'text-brand-primary',
      bg: 'bg-brand-primary/10'
    },
    {
      label: 'Invested',
      value: formatCurrency(summary.totalInvested),
      icon: FiPackage,
      color: 'text-brand-blue',
      bg: 'bg-brand-blue/10'
    },
    {
      label: 'Realized P&L',
      value: formatCurrency(summary.totalRealizedPnl),
      icon: FiTrendingUp,
      color: summary.totalRealizedPnl >= 0 ? 'text-brand-green' : 'text-brand-red',
      bg: summary.totalRealizedPnl >= 0 ? 'bg-brand-green/10' : 'bg-brand-red/10',
      sub: formatPercent(((summary.totalRealizedPnl / startBalance) * 100))
    },
    {
      label: 'Portfolio Value',
      value: formatCurrency(totalValue),
      icon: FiActivity,
      color: totalPnl >= 0 ? 'text-brand-green' : 'text-brand-red',
      bg: 'bg-dark-600',
      sub: formatPercent(pnlPercent)
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map(({ label, value, icon: Icon, color, bg, sub }) => (
        <div key={label} className="card">
          <div className="flex items-start justify-between mb-2">
            <div className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center`}>
              <Icon className={`${color} text-base`} />
            </div>
          </div>
          <p className="text-gray-400 text-xs mb-1">{label}</p>
          <p className={`text-lg font-bold ${color}`}>{value}</p>
          {sub && <p className={`text-xs mt-0.5 ${getPriceClass(parseFloat(sub))}`}>{sub}</p>}
        </div>
      ))}
    </div>
  );
}
