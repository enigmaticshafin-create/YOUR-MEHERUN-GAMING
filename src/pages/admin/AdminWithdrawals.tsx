import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Check, X, Clock, Wallet, User, Phone, Coins, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '../../lib/utils';

const AdminWithdrawals = () => {
  const navigate = useNavigate();
  const [requests, setRequests] = useState<any[]>([]);
  
  useEffect(() => {
    const saved = localStorage.getItem('ff_admin_withdrawals');
    if (saved) {
      setRequests(JSON.parse(saved));
    } else {
      const initialRequests = [
        { id: 'w1', user: 'ProGamerFF', amount: 500, method: 'bkash', number: '01712345678', status: 'pending', time: '10m ago' },
        { id: 'w2', user: 'SkyLord', amount: 1200, method: 'nagad', number: '01887654321', status: 'pending', time: '1h ago' },
        { id: 'w3', user: 'NoobMaster', amount: 50, method: 'rocket', number: '01911223344', status: 'approved', time: '5h ago' },
      ];
      setRequests(initialRequests);
      localStorage.setItem('ff_admin_withdrawals', JSON.stringify(initialRequests));
    }
  }, []);

  const saveToStorage = (data: any[]) => {
    setRequests(data);
    localStorage.setItem('ff_admin_withdrawals', JSON.stringify(data));
  };

  const handleAction = (id: string, action: 'approved' | 'rejected') => {
    const updated = requests.map(r => r.id === id ? { ...r, status: action } : r);
    saveToStorage(updated);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('আপনি কি নিশ্চিত যে আপনি এই রিকোয়েস্টটি মুছে ফেলতে চান?')) {
      const updated = requests.filter(r => r.id !== id);
      saveToStorage(updated);
    }
  };

  const handleClearAll = () => {
    if (window.confirm('আপনি কি নিশ্চিত যে আপনি সমস্ত রিকোয়েস্ট মুছে ফেলতে চান?')) {
      saveToStorage([]);
    }
  };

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
          <h1 className="text-2xl font-black uppercase tracking-tighter leading-none">উইথড্রয়াল <span className="text-brand">রিকোয়েস্ট</span></h1>
          <p className="text-[9px] text-gray-500 font-black uppercase tracking-[0.2em] mt-1">পেমেন্ট অনুমোদন বা বাতিল করুন</p>
        </div>
        <button 
          onClick={handleClearAll}
          className="p-3 bg-red-500/10 text-red-500 rounded-xl border border-red-500/10 hover:bg-red-500 hover:text-white transition-all"
          title="সব মুছুন"
        >
          <Trash2 size={20} />
        </button>
      </header>

      <div className="space-y-4">
        {requests.length === 0 ? (
          <div className="text-center py-20 bg-surface-light/30 rounded-[2.5rem] border border-dashed border-white/10">
            <Wallet size={48} className="text-gray-700 mx-auto mb-4" />
            <p className="text-gray-500 font-black uppercase tracking-widest text-[10px]">কোন রিকোয়েস্ট পাওয়া যায়নি</p>
          </div>
        ) : (
          requests.map((r) => (
            <motion.div 
              key={r.id}
              layout
              className="bg-surface-light/50 backdrop-blur-sm rounded-[2rem] border border-white/5 overflow-hidden group"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center border border-white/5 shadow-inner">
                      <User size={24} className="text-gray-600 group-hover:text-brand transition-colors" />
                    </div>
                    <div>
                      <h3 className="text-base font-black uppercase tracking-tight leading-none mb-1.5">{r.user}</h3>
                      <p className="text-[9px] text-gray-500 font-black uppercase tracking-[0.2em] flex items-center gap-1.5">
                        <Clock size={12} className="text-brand" /> {r.time}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${
                      r.status === 'pending' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/10' :
                      r.status === 'approved' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/10' :
                      'bg-red-500/10 text-red-500 border border-red-500/10'
                    }`}>
                      {r.status === 'pending' ? 'পেন্ডিং' : r.status === 'approved' ? 'অনুমোদিত' : 'বাতিল'}
                    </div>
                    <button 
                      onClick={() => handleDelete(r.id)}
                      className="p-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-lg transition-all border border-red-500/10"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-black/40 p-4 rounded-2xl border border-white/5">
                    <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest mb-1.5">পরিমাণ</p>
                    <p className="text-xl font-black text-brand">{formatCurrency(r.amount)}</p>
                  </div>
                  <div className="bg-black/40 p-4 rounded-2xl border border-white/5">
                    <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest mb-1.5">পদ্ধতি</p>
                    <p className="text-sm font-black uppercase tracking-tight flex items-center gap-2">
                      <Wallet size={16} className="text-gray-400" /> {r.method}
                    </p>
                  </div>
                </div>

                <div className="bg-black/40 p-5 rounded-2xl border border-white/5 mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest mb-1.5">পেমেন্ট নম্বর</p>
                    <p className="text-base font-black tracking-[0.1em] flex items-center gap-2.5">
                      <Phone size={18} className="text-brand" /> {r.number}
                    </p>
                  </div>
                  <button className="p-3 bg-white/5 text-gray-400 rounded-xl hover:text-white transition-all border border-white/5">
                    <Check size={20} />
                  </button>
                </div>

                {r.status === 'pending' && (
                  <div className="flex gap-3">
                    <button 
                      onClick={() => handleAction(r.id, 'approved')}
                      className="flex-1 bg-emerald-500 text-white py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
                    >
                      <Check size={16} /> অনুমোদন করুন
                    </button>
                    <button 
                      onClick={() => handleAction(r.id, 'rejected')}
                      className="flex-1 bg-red-500/10 text-red-500 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 border border-red-500/10 active:scale-95 transition-all"
                    >
                      <X size={16} /> বাতিল করুন
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminWithdrawals;
