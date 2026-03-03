import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Search, User, Edit2, Save, X, Coins, ShieldCheck, ShieldAlert, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '../../lib/utils';

const AdminUsers = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [editingUser, setEditingUser] = useState<string | null>(null);
  const [users, setUsers] = useState<any[]>([]);
  
  useEffect(() => {
    const saved = localStorage.getItem('ff_admin_users');
    if (saved) {
      setUsers(JSON.parse(saved));
    } else {
      const initialUsers = [
        { id: 'u1', username: 'ProGamerFF', email: 'pro@ff.com', balance: 500, matches: 12, status: 'active' },
        { id: 'u2', username: 'SkyLord', email: 'sky@ff.com', balance: 1200, matches: 45, status: 'active' },
        { id: 'u3', username: 'NoobMaster', email: 'noob@ff.com', balance: 50, matches: 2, status: 'banned' },
      ];
      setUsers(initialUsers);
      localStorage.setItem('ff_admin_users', JSON.stringify(initialUsers));
    }
  }, []);

  const saveToStorage = (data: any[]) => {
    setUsers(data);
    localStorage.setItem('ff_admin_users', JSON.stringify(data));
  };

  const handleUpdateBalance = (id: string, amount: number) => {
    const updated = users.map(u => u.id === id ? { ...u, balance: amount } : u);
    saveToStorage(updated);
    setEditingUser(null);
  };

  const handleDeleteUser = (id: string) => {
    if (window.confirm('আপনি কি নিশ্চিত যে আপনি এই ইউজারটি মুছে ফেলতে চান?')) {
      const updated = users.filter(u => u.id !== id);
      saveToStorage(updated);
    }
  };

  const handleClearAll = () => {
    if (window.confirm('আপনি কি নিশ্চিত যে আপনি সমস্ত ইউজার মুছে ফেলতে চান?')) {
      saveToStorage([]);
    }
  };

  const filteredUsers = users.filter(u => 
    u.username.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 pb-24">
      <header className="flex items-center gap-4 mb-10">
        <button 
          onClick={() => navigate('/admin/dashboard')}
          className="p-3 bg-surface-light rounded-xl border border-white/5 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-black uppercase tracking-tighter leading-none">ইউজার <span className="text-brand">কন্ট্রোল</span></h1>
          <p className="text-[9px] text-gray-500 font-black uppercase tracking-[0.2em] mt-1">ইউজার অ্যাকাউন্ট ও ব্যালেন্স পরিচালনা</p>
        </div>
        <button 
          onClick={handleClearAll}
          className="p-3 bg-red-500/10 text-red-500 rounded-xl border border-red-500/10 hover:bg-red-500 hover:text-white transition-all"
          title="সব মুছুন"
        >
          <Trash2 size={20} />
        </button>
      </header>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
        <input 
          type="text" 
          placeholder="ইউজারনেম বা ইমেল দিয়ে খুঁজুন..."
          className="w-full bg-surface-light border border-white/5 p-5 pl-12 rounded-2xl text-sm font-bold focus:border-brand outline-none transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        {filteredUsers.length === 0 ? (
          <div className="text-center py-20 bg-surface-light/30 rounded-[2.5rem] border border-dashed border-white/10">
            <User size={48} className="text-gray-700 mx-auto mb-4" />
            <p className="text-gray-500 font-black uppercase tracking-widest text-[10px]">কোন ইউজার পাওয়া যায়নি</p>
          </div>
        ) : (
          filteredUsers.map((u) => (
            <motion.div 
              key={u.id}
              layout
              className="bg-surface-light/50 backdrop-blur-sm rounded-[2rem] border border-white/5 overflow-hidden group"
            >
              <div className="p-5 flex items-center gap-5">
                <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center border border-white/5 shadow-inner">
                  <User size={28} className="text-gray-600 group-hover:text-brand transition-colors" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-base font-black uppercase tracking-tight leading-none">{u.username}</h3>
                    {u.status === 'banned' ? (
                      <span className="text-[8px] bg-red-500/10 text-red-500 px-2 py-0.5 rounded-lg font-black uppercase tracking-widest">নিষিদ্ধ</span>
                    ) : (
                      <span className="text-[8px] bg-green-500/10 text-green-500 px-2 py-0.5 rounded-lg font-black uppercase tracking-widest">সক্রিয়</span>
                    )}
                  </div>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{u.email}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-brand leading-none mb-1">{formatCurrency(u.balance)}</p>
                  <div className="flex gap-2 justify-end">
                    <button 
                      onClick={() => setEditingUser(u.id)}
                      className="p-2 bg-white/5 text-gray-400 hover:text-white rounded-lg transition-all border border-white/5"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button 
                      onClick={() => handleDeleteUser(u.id)}
                      className="p-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-lg transition-all border border-red-500/10"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>

              <AnimatePresence>
                {editingUser === u.id && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6 pt-2 border-t border-white/5 bg-black/20"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="relative flex-1">
                        <Coins className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                        <input 
                          type="number" 
                          defaultValue={u.balance}
                          className="w-full bg-black border border-white/10 p-4 pl-12 rounded-xl text-sm font-bold focus:border-brand outline-none"
                          id={`balance-${u.id}`}
                        />
                      </div>
                      <button 
                        onClick={() => {
                          const input = document.getElementById(`balance-${u.id}`) as HTMLInputElement;
                          handleUpdateBalance(u.id, Number(input.value));
                        }}
                        className="p-4 bg-brand text-white rounded-xl shadow-lg shadow-brand/20 active:scale-95 transition-all"
                      >
                        <Save size={20} />
                      </button>
                      <button 
                        onClick={() => setEditingUser(null)}
                        className="p-4 bg-white/5 text-gray-400 rounded-xl border border-white/5"
                      >
                        <X size={20} />
                      </button>
                    </div>
                    <div className="flex gap-3">
                      <button className="flex-1 bg-red-500/10 text-red-500 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 border border-red-500/10 hover:bg-red-500 hover:text-white transition-all">
                        <ShieldAlert size={14} /> নিষিদ্ধ করুন
                      </button>
                      <button className="flex-1 bg-blue-500/10 text-blue-500 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 border border-blue-500/10 hover:bg-blue-500 hover:text-white transition-all">
                        <ShieldCheck size={14} /> পাসওয়ার্ড রিসেট
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminUsers;
