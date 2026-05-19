import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../../context/AuthContext';
import { formatCurrency } from '../../utils/format';
import { FiActivity, FiUser, FiLogOut, FiBriefcase } from 'react-icons/fi';

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-800 border-b border-dark-400 h-14 flex items-center px-4 md:px-6">
      <div className="flex items-center gap-2 mr-6">
        <FiActivity className="text-brand-primary text-xl" />
        <span className="text-white font-bold text-lg tracking-wide">PaperTrade</span>
      </div>

      <div className="hidden md:flex items-center gap-1 flex-1">
        <NavLink href="/dashboard" active={router.pathname === '/dashboard'}>Dashboard</NavLink>
        <NavLink href="/portfolio" active={router.pathname === '/portfolio'}>Portfolio</NavLink>
      </div>

      <div className="flex items-center gap-3 ml-auto">
        {user && (
          <>
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-xs text-gray-400">Balance</span>
              <span className="text-sm font-semibold text-brand-primary">{formatCurrency(user.balance)}</span>
            </div>
            <div className="w-px h-8 bg-dark-400" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center">
                <span className="text-dark-900 font-bold text-sm">{user.username?.[0]?.toUpperCase()}</span>
              </div>
              <span className="hidden md:block text-sm text-gray-300">{user.username}</span>
            </div>
            <button onClick={logout} className="text-gray-400 hover:text-red-400 transition-colors p-1" title="Logout">
              <FiLogOut className="text-lg" />
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

function NavLink({ href, active, children }) {
  return (
    <Link href={href}
      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
        active ? 'bg-dark-600 text-white' : 'text-gray-400 hover:text-white hover:bg-dark-600'
      }`}>
      {children}
    </Link>
  );
}
