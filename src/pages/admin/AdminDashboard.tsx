import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Trophy, 
  Wallet, 
  Settings, 
  LogOut, 
  Plus, 
  TrendingUp, 
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  RefreshCcw,
  Trash2,
  X
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { formatCurrency } from '../../lib/utils';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [showResetModal, setShowResetModal] = useState(false);
  const [statsData, setStatsData] = useState({
    users: 0,
    tournaments: 0,
    pendingDeposits: 0,
    pendingWithdrawals: 0
  });

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem('ff_admin_users') || '[]');
    const tournaments = JSON.parse(localStorage.getItem('ff_tournaments') || '[]');
    const deposits = JSON.parse(localStorage.getItem('ff_admin_deposits') || '[]');
    const withdrawals = JSON.parse(localStorage.getItem('ff_admin_withdrawals') || '[]');
    
    setStatsData({
      users: users.length,
      tournaments: tournaments.length,
      pendingDeposits: deposits.filter((d: any) => d.status === 'pending').length,
      pendingWithdrawals: withdrawals.filter((w: any) => w.status === 'pending').length
    });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('ff_admin');
    window.location.href = '/';
  };

  const handleResetSystem = () => {
    // Clear all app-related local storage
    const keysToKeep = ['ff_admin']; // Keep admin logged in
    Object.keys(localStorage).forEach(key => {
      if (!keysToKeep.includes(key)) {
        localStorage.removeItem(key);
      }
    });
    window.location.reload();
  };

  const stats = [
    { label: 'মোট ইউজার', value: statsData.users.toString(), icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { label: 'টুর্নামেন্ট', value: statsData.tournaments.toString(), icon: Trophy, color: 'text-brand', bg: 'bg-brand/10' },
    { label: 'পেন্ডিং ডিপোজিট', value: statsData.pendingDeposits.toString(), icon: Wallet, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { label: 'পেন্ডিং উইথড্রয়াল', value: statsData.pendingWithdrawals.toString(), icon: AlertCircle, color: 'text-amber-400', bg: 'bg-amber-400/10' },
  ];

  const quickActions = [
    { label: 'ম্যাচ ম্যানেজমেন্ট', icon: Trophy, path: '/admin/tournaments', desc: 'নতুন ম্যাচ যোগ করুন বা মুছুন' },
    { label: 'ডিপোজিট রিকোয়েস্ট', icon: Wallet, path: '/admin/deposits', desc: 'ব্যবহারকারীর টাকা জমা চেক করুন' },
    { label: 'উইথড্রয়াল রিকোয়েস্ট', icon: AlertCircle, path: '/admin/withdrawals', desc: 'টাকা উত্তোলনের অনুরোধ দেখুন' },
    { label: 'ইউজার কন্ট্রোল', icon: Users, path: '/admin/users', desc: 'ইউজার ব্যালেন্স ও তথ্য পরিবর্তন' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 pb-24">
      {/* Header */}
      <header className="flex justify-between items-center mb-12">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-brand rounded-2xl flex items-center justify-center shadow-lg shadow-brand/20">
            <ShieldCheck size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black uppercase tracking-tighter leading-none">কমান্ড <span className="text-brand">সেন্টার</span></h1>
            <p className="text-[9px] text-gray-500 font-black uppercase tracking-[0.2em] mt-1">অ্যাডমিন কন্ট্রোল প্যানেল v2.0</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setShowResetModal(true)}
            className="p-3 bg-white/5 rounded-xl border border-white/5 text-gray-400 hover:text-red-500 transition-all"
            title="সিস্টেম রিসেট"
          >
            <RefreshCcw size={20} />
          </button>
          <button 
            onClick={handleLogout}
            className="p-3 bg-white/5 rounded-xl border border-white/5 text-gray-400 hover:text-white transition-all"
          >
            <LogOut size={20} />
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-12">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-surface-light/50 backdrop-blur-md p-6 rounded-[2rem] border border-white/5 relative overflow-hidden group"
          >
            <div className={`absolute -right-4 -top-4 w-20 h-20 ${stat.bg} rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity`}></div>
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4 border border-white/5`}>
              <stat.icon size={24} />
            </div>
            <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-2xl font-black tracking-tight">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-8 px-1">
          <h2 className="text-xs font-black uppercase tracking-[0.3em] text-gray-500">কুইক কন্ট্রোল</h2>
          <div className="h-px flex-1 bg-white/5 mx-6"></div>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {quickActions.map((action, i) => (
            <Link
              key={i}
              to={action.path}
              className="bg-surface-light/30 backdrop-blur-sm p-6 rounded-[2rem] border border-white/5 flex items-center justify-between hover:bg-white/5 transition-all group hover:-translate-y-1"
            >
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-gray-400 group-hover:text-brand group-hover:bg-brand/10 transition-all border border-white/5">
                  <action.icon size={28} />
                </div>
                <div>
                  <span className="text-base font-black uppercase tracking-tight block">{action.label}</span>
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-0.5 block">{action.desc}</span>
                </div>
              </div>
              <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                <ArrowRight size={18} className="text-white" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Reset Modal */}
      <AnimatePresence>
        {showResetModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-md flex items-center justify-center p-6"
          >
            <div className="w-full max-w-sm bg-surface-light rounded-[3rem] p-10 border border-red-500/20 text-center shadow-2xl shadow-red-500/10">
              <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-red-500/20">
                <Trash2 size={40} className="text-red-500" />
              </div>
              <h2 className="text-2xl font-black uppercase tracking-tighter mb-4">সিস্টেম রিসেট?</h2>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest leading-relaxed mb-10">
                আপনি কি নিশ্চিত? এটি সমস্ত ইউজার ডেটা, টুর্নামেন্ট এবং ট্রানজ্যাকশন হিস্ট্রি মুছে ফেলবে। এটি আর ফিরে পাওয়া যাবে না।
              </p>
              <div className="space-y-3">
                <button 
                  onClick={handleResetSystem}
                  className="w-full bg-red-500 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-red-500/20 active:scale-95 transition-all"
                >
                  হ্যাঁ, সবকিছু মুছে ফেলুন
                </button>
                <button 
                  onClick={() => setShowResetModal(false)}
                  className="w-full bg-white/5 text-gray-400 py-5 rounded-2xl font-black uppercase tracking-widest text-xs active:scale-95 transition-all"
                >
                  না, ফিরে যান
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
