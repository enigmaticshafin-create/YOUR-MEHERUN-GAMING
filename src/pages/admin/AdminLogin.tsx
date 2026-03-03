import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Lock, User, ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('ff_admin') === 'true') {
      navigate('/admin/dashboard');
    }
  }, [navigate]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple mock admin login
    if (username === 'yourmeherun007@gmail.com' && password === 'MEHERUN@1a') {
      localStorage.setItem('ff_admin', 'true');
      window.location.href = '/admin/dashboard';
    } else {
      setError('ভুল অ্যাডমিন তথ্য');
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-6 py-12">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-surface-light rounded-[2.5rem] p-10 border border-white/5 shadow-2xl"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-brand/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-brand/30">
            <ShieldAlert size={32} className="text-brand" />
          </div>
          <h1 className="text-2xl font-black text-white uppercase tracking-tighter">
            অ্যাডমিন <span className="text-brand">প্যানেল</span>
          </h1>
          <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mt-2">
            শুধুমাত্র অনুমোদিত কর্মীদের জন্য
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-red-500 text-[10px] font-black uppercase text-center">
              {error}
            </div>
          )}
          
          <div className="space-y-4">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                type="email"
                placeholder="অ্যাডমিন ইমেইল"
                required
                className="w-full bg-black border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-brand transition-all font-bold"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                type="password"
                placeholder="অ্যাডমিন পাসওয়ার্ড"
                required
                className="w-full bg-black border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-brand transition-all font-bold"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-brand hover:bg-brand-dark text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-brand/20 transition-all active:scale-95"
          >
            অ্যাক্সেস কন্ট্রোল
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
