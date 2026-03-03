import React, { useState } from 'react';
import { Bell, Wallet, X, Info } from 'lucide-react';
import { formatCurrency } from '../lib/utils';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';

const Header = () => {
  const { t, language, setLanguage } = useLanguage();
  const [showNotifications, setShowNotifications] = useState(false);
  const savedUser = localStorage.getItem('ff_user');
  const user = savedUser ? JSON.parse(savedUser) : null;

  const notifications = [
    { id: 1, title: 'Welcome to YOURS MEHERUN GAMING!', message: 'Start your journey and win big rewards.', time: 'Just now' },
    { id: 2, title: 'New Tournament Added', message: 'Check out the latest Free Fire matches.', time: '2h ago' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-black/80 backdrop-blur-md border-b border-white/5 px-4 py-3">
      <div className="flex items-center justify-between max-w-lg mx-auto">
        <div className="flex items-center gap-3">
          <Link to="/profile">
            <img
              src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Guest'}
              alt="Avatar"
              className="w-10 h-10 rounded-full border-2 border-brand p-0.5"
              referrerPolicy="no-referrer"
            />
          </Link>
          <div>
            <h1 className="text-sm font-bold leading-none">
              {user ? user.username : t('welcome')}
            </h1>
            <p className="text-[10px] text-brand mt-1 uppercase tracking-tighter font-black">YOURS MEHERUN GAMING</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
            className="text-[10px] font-black bg-white/10 px-2 py-1 rounded border border-white/5 uppercase tracking-widest"
          >
            {language === 'en' ? 'BN' : 'EN'}
          </button>
          {user && (
            <Link 
              to="/wallet"
              className="flex items-center gap-2 bg-surface-light px-3 py-1.5 rounded-full border border-white/5"
            >
              <Wallet size={14} className="text-brand" />
              <span className="text-xs font-bold">{formatCurrency(user.balance)}</span>
            </Link>
          )}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-gray-400 hover:text-white transition-colors"
            >
              <Bell size={20} />
              {user && <span className="absolute top-2 right-2 w-2 h-2 bg-brand rounded-full border-2 border-black"></span>}
            </button>

            <AnimatePresence>
              {showNotifications && (
                <>
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setShowNotifications(false)}
                    className="fixed inset-0 z-40 bg-black/20"
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-72 bg-surface-light rounded-2xl border border-white/10 shadow-2xl z-50 overflow-hidden"
                  >
                    <div className="p-4 border-b border-white/5 flex justify-between items-center">
                      <h3 className="text-xs font-black uppercase tracking-widest">Notifications</h3>
                      <button onClick={() => setShowNotifications(false)} className="text-gray-500 hover:text-white">
                        <X size={14} />
                      </button>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.length > 0 ? (
                        notifications.map((n) => (
                          <div key={n.id} className="p-4 border-b border-white/5 hover:bg-white/5 transition-colors">
                            <div className="flex gap-3">
                              <div className="p-2 bg-brand/10 rounded-lg h-fit">
                                <Info size={14} className="text-brand" />
                              </div>
                              <div>
                                <p className="text-xs font-bold text-white">{n.title}</p>
                                <p className="text-[10px] text-gray-500 mt-1 leading-relaxed">{n.message}</p>
                                <p className="text-[8px] text-brand font-bold uppercase mt-2">{n.time}</p>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-8 text-center">
                          <p className="text-xs text-gray-500 font-bold uppercase">No notifications</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
