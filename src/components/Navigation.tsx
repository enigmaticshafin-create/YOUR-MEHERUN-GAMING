import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Trophy, Wallet, User, LayoutGrid, Bell } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';

interface NavigationProps {
  onProtectedClick: () => void;
  isAuthenticated: boolean;
}

const Navigation: React.FC<NavigationProps> = ({ onProtectedClick, isAuthenticated }) => {
  const { t } = useLanguage();
  const navItems = [
    { icon: Home, label: t('home'), path: '/', protected: false },
    { icon: Trophy, label: t('matches'), path: '/matches', protected: false },
    { icon: LayoutGrid, label: t('leaderboard'), path: '/leaderboard', protected: false },
    { icon: Wallet, label: t('wallet'), path: '/wallet', protected: true },
    { icon: User, label: t('profile'), path: '/profile', protected: true },
    { icon: Bell, label: 'Notice', path: '/notice', protected: false },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-lg border-t border-white/5 pb-safe">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {navItems.map((item) => {
          const content = (
            <div className="flex flex-col items-center justify-center w-full h-full">
              <item.icon size={20} className="mb-1" />
              <span className="text-[10px] font-medium uppercase tracking-wider">
                {item.label}
              </span>
            </div>
          );

          if (item.protected && !isAuthenticated) {
            return (
              <button
                key={item.path}
                onClick={onProtectedClick}
                className="flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-gray-300 transition-colors duration-200"
              >
                {content}
              </button>
            );
          }

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center justify-center w-full h-full transition-colors duration-200',
                  isActive ? 'text-brand' : 'text-gray-500 hover:text-gray-300'
                )
              }
            >
              {content}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default Navigation;
