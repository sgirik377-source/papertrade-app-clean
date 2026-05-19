import Link from 'next/link';
import { useRouter } from 'next/router';
import { FiGrid, FiBriefcase, FiTrendingUp, FiSettings } from 'react-icons/fi';

const links = [
  { href: '/dashboard', icon: FiGrid, label: 'Dashboard' },
  { href: '/portfolio', icon: FiBriefcase, label: 'Portfolio' },
];

export default function Sidebar() {
  const router = useRouter();

  return (
    <aside className="fixed left-0 top-14 bottom-0 w-16 md:w-56 bg-dark-800 border-r border-dark-400 flex flex-col py-4 z-40">
      <nav className="flex flex-col gap-1 px-2">
        {links.map(({ href, icon: Icon, label }) => {
          const active = router.pathname === href;
          return (
            <Link key={href} href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                active
                  ? 'bg-brand-primary/10 text-brand-primary border border-brand-primary/20'
                  : 'text-gray-400 hover:bg-dark-600 hover:text-white'
              }`}>
              <Icon className="text-lg flex-shrink-0" />
              <span className="hidden md:block text-sm font-medium">{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto px-2">
        <div className="hidden md:block bg-dark-600 rounded-xl p-3 border border-dark-400">
          <div className="flex items-center gap-2 mb-1">
            <FiTrendingUp className="text-brand-primary" />
            <span className="text-xs font-semibold text-white">Paper Trading</span>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">Practice trading with $10,000 virtual money</p>
        </div>
      </div>
    </aside>
  );
}
