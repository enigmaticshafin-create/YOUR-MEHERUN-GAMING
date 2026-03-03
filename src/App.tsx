import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Matches from './pages/Matches';
import Wallet from './pages/Wallet';
import Deposit from './pages/Deposit';
import Profile from './pages/Profile';
import Leaderboard from './pages/Leaderboard';
import Notice from './pages/Notice';
import Auth from './pages/Auth';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminTournaments from './pages/admin/AdminTournaments';
import AdminUsers from './pages/admin/AdminUsers';
import AdminWithdrawals from './pages/admin/AdminWithdrawals';
import AdminDeposits from './pages/admin/AdminDeposits';
import { User } from './types';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, Facebook, X, Youtube, Music2, ExternalLink } from 'lucide-react';

function AppContent() {
  const { t } = useLanguage();
  const location = useLocation();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAuth, setShowAuth] = useState(false);
  const [showContact, setShowContact] = useState(false);

  const isAdminRoute = location.pathname.startsWith('/admin');
  const isAdminLoggedIn = localStorage.getItem('ff_admin') === 'true';

  useEffect(() => {
    const savedUser = localStorage.getItem('ff_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // Force admin to stay in admin panel if logged in
  useEffect(() => {
    if (isAdminLoggedIn && !isAdminRoute) {
      window.location.href = '/admin/dashboard';
    }
  }, [isAdminLoggedIn, isAdminRoute]);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setShowAuth(false);
    localStorage.setItem('ff_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('ff_user');
  };

  const requireAuth = (callback: () => void) => {
    if (user) {
      callback();
    } else {
      setShowAuth(true);
    }
  };

  if (loading) return null;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col max-w-lg mx-auto border-x border-white/5 shadow-2xl shadow-white/5 relative">
      {!isAdminRoute && <Header />}
      
      <main className="flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Dashboard onJoinClick={() => requireAuth(() => {})} />} />
          <Route path="/matches" element={<Matches onJoinClick={() => requireAuth(() => {})} />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route 
            path="/wallet" 
            element={user ? <Wallet /> : <Navigate to="/" replace />} 
          />
          <Route 
            path="/deposit" 
            element={user ? <Deposit /> : <Navigate to="/" replace />} 
          />
          <Route 
            path="/profile" 
            element={user ? <Profile user={user} onLogout={handleLogout} onContactClick={() => setShowContact(true)} onUpdateUser={handleLogin} /> : <Navigate to="/" replace />} 
          />
          <Route path="/notice" element={<Notice />} />
          
          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route 
            path="/admin/dashboard" 
            element={isAdminLoggedIn ? <AdminDashboard /> : <Navigate to="/admin/login" replace />} 
          />
          <Route 
            path="/admin/tournaments" 
            element={isAdminLoggedIn ? <AdminTournaments /> : <Navigate to="/admin/login" replace />} 
          />
          <Route 
            path="/admin/users" 
            element={isAdminLoggedIn ? <AdminUsers /> : <Navigate to="/admin/login" replace />} 
          />
          <Route 
            path="/admin/withdrawals" 
            element={isAdminLoggedIn ? <AdminWithdrawals /> : <Navigate to="/admin/login" replace />} 
          />
          <Route 
            path="/admin/deposits" 
            element={isAdminLoggedIn ? <AdminDeposits /> : <Navigate to="/admin/login" replace />} 
          />
          
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      {!isAdminRoute && <Navigation onProtectedClick={() => setShowAuth(true)} isAuthenticated={!!user} />}

      {/* Floating Contact Button */}
      {!isAdminRoute && (
        <button 
          onClick={() => setShowContact(true)}
          className="fixed bottom-24 right-4 z-50 bg-brand text-white p-4 rounded-full shadow-2xl shadow-brand/50 hover:scale-110 active:scale-95 transition-all"
        >
          <MessageCircle size={24} />
        </button>
      )}

        <AnimatePresence>
          {showContact && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[110] bg-black flex flex-col items-center justify-center p-6"
            >
              <button 
                onClick={() => setShowContact(false)}
                className="absolute top-8 right-8 text-white/50 hover:text-white p-2"
              >
                <X size={32} />
              </button>

              <div className="w-full max-w-md text-center">
                <motion.div
                  initial={{ scale: 0.8, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  className="mb-12"
                >
                  <div className="w-20 h-20 bg-brand/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-brand/30">
                    <MessageCircle size={40} className="text-brand" />
                  </div>
                  <h2 className="text-3xl font-black uppercase tracking-tighter">{t('contactUs')}</h2>
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-2 leading-relaxed">
                    Connect with us on Facebook for 24/7 Support
                  </p>
                </motion.div>
                
                <div className="space-y-4">
                  <a 
                    href="https://www.facebook.com/your.meherun.gaming/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full bg-blue-600 text-white py-8 rounded-[2rem] flex flex-col items-center justify-center gap-3 hover:bg-blue-700 transition-all shadow-2xl shadow-blue-600/30 group active:scale-95"
                  >
                    <Facebook size={48} />
                    <div className="text-center">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70 mb-1">Official Facebook ID</p>
                      <p className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
                        YOURS MEHERUN GAMING <ExternalLink size={16} />
                      </p>
                    </div>
                  </a>

                  <div className="grid grid-cols-2 gap-4">
                    <a 
                      href="https://www.youtube.com/@YourMeherungaming" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-surface-light p-6 rounded-[2rem] border border-white/5 flex flex-col items-center gap-2 hover:bg-white/5 transition-colors"
                    >
                      <Youtube size={24} className="text-red-600" />
                      <span className="text-[10px] font-black uppercase tracking-widest">{t('youtube')}</span>
                    </a>
                    <a 
                      href="https://www.tiktok.com/@wanted_meherun" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-surface-light p-6 rounded-[2rem] border border-white/5 flex flex-col items-center gap-2 hover:bg-white/5 transition-colors"
                    >
                      <Music2 size={24} className="text-white" />
                      <span className="text-[10px] font-black uppercase tracking-widest">{t('tiktok')}</span>
                    </a>
                  </div>
                </div>

                <div className="mt-12 p-6 bg-surface-light/50 rounded-3xl border border-white/5">
                  <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest leading-relaxed">
                    Our admin team will respond to your messages as soon as possible. InshaAllah, your issues will be resolved within 24 hours.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {showAuth && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <div className="w-full max-w-md relative">
                <button 
                  onClick={() => setShowAuth(false)}
                  className="absolute -top-12 right-0 text-white/50 hover:text-white text-xs font-bold uppercase tracking-widest"
                >
                  {t('close')}
                </button>
                <Auth onLogin={handleLogin} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <AppContent />
      </Router>
    </LanguageProvider>
  );
}
