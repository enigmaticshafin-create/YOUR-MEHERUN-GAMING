import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Check, 
  X, 
  Search, 
  Filter,
  Wallet,
  Clock,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Trash2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatCurrency, cn } from '../../lib/utils';

interface DepositRequest {
  id: string;
  userId: string;
  username: string;
  amount: number;
  method: 'bkash' | 'nagad' | 'rocket';
  number: string;
  txId: string;
  status: 'pending' | 'approved' | 'rejected';
  timestamp: string;
}

const AdminDeposits = () => {
  const navigate = useNavigate();
  const [deposits, setDeposits] = useState<DepositRequest[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');

  useEffect(() => {
    const saved = localStorage.getItem('ff_admin_deposits');
    if (saved) {
      setDeposits(JSON.parse(saved));
    } else {
      const initialDeposits: DepositRequest[] = [
        { id: '1', userId: '101', username: 'Warrior_01', amount: 500, method: 'bkash', number: '01711223344', txId: '8X92K1L0', status: 'pending', timestamp: '১০ মিনিট আগে' },
        { id: '2', userId: '105', username: 'ProGamer', amount: 1000, method: 'nagad', number: '01822334455', txId: '9Y33M2P1', status: 'pending', timestamp: '২৫ মিনিট আগে' },
        { id: '3', userId: '110', username: 'Elite_FF', amount: 200, method: 'rocket', number: '01933445566', txId: '7Z11N4Q2', status: 'approved', timestamp: '১ ঘণ্টা আগে' },
        { id: '4', userId: '115', username: 'SniperKing', amount: 5000, method: 'bkash', number: '01644556677', txId: '6W00O5R3', status: 'rejected', timestamp: '২ ঘণ্টা আগে' },
      ];
      setDeposits(initialDeposits);
      localStorage.setItem('ff_admin_deposits', JSON.stringify(initialDeposits));
    }
  }, []);

  const saveToStorage = (data: DepositRequest[]) => {
    setDeposits(data);
    localStorage.setItem('ff_admin_deposits', JSON.stringify(data));
  };

  const handleStatusChange = (id: string, newStatus: 'approved' | 'rejected') => {
    const updated = deposits.map(d => d.id === id ? { ...d, status: newStatus } : d);
    saveToStorage(updated);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('আপনি কি নিশ্চিত যে আপনি এই রিকোয়েস্টটি মুছে ফেলতে চান?')) {
      const updated = deposits.filter(d => d.id !== id);
      saveToStorage(updated);
    }
  };

  const handleClearAll = () => {
    if (window.confirm('আপনি কি নিশ্চিত যে আপনি সমস্ত রিকোয়েস্ট মুছে ফেলতে চান?')) {
      saveToStorage([]);
    }
  };

  const filteredDeposits = deposits.filter(d => filter === 'all' || d.status === filter);

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 pb-24">
      <header className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => navigate('/admin/dashboard')}
          className="p-3 bg-surface-light rounded-xl border border-white/5 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1">
          <h1 className="text-xl font-black uppercase tracking-tighter leading-none">ডিপোজিট <span className="text-brand">ম্যানেজার</span></h1>
          <p className="text-[9px] text-gray-500 font-black uppercase tracking-[0.2em] mt-1">পেমেন্ট যাচাই এবং অনুমোদন</p>
        </div>
        <button 
          onClick={handleClearAll}
          className="p-3 bg-red-500/10 text-red-500 rounded-xl border border-red-500/10 hover:bg-red-500 hover:text-white transition-all"
          title="সব মুছুন"
        >
          <Trash2 size={20} />
        </button>
      </header>

      {/* Filters */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        {(['all', 'pending', 'approved', 'rejected'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all shrink-0 border",
              filter === f ? "bg-brand text-white border-brand shadow-lg shadow-brand/20" : "bg-surface-light text-gray-500 border-white/5"
            )}
          >
            {f === 'all' ? 'সব' : f === 'pending' ? 'পেন্ডিং' : f === 'approved' ? 'অনুমোদিত' : 'বাতিল'}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredDeposits.length === 0 ? (
          <div className="py-20 text-center bg-surface-light/30 rounded-[2.5rem] border border-dashed border-white/10">
            <div className="w-16 h-16 bg-surface-light rounded-full flex items-center justify-center mx-auto mb-4 border border-white/5">
              <Clock size={24} className="text-gray-600" />
            </div>
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">কোনো রিকোয়েস্ট পাওয়া যায়নি</p>
          </div>
        ) : (
          filteredDeposits.map((deposit) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              key={deposit.id}
              className="bg-surface-light/50 backdrop-blur-sm rounded-[2rem] border border-white/5 overflow-hidden group"
            >
              <div className="p-6 border-b border-white/5 flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-base font-black uppercase tracking-tight leading-none">{deposit.username}</span>
                    <span className="text-[9px] text-gray-500 font-black uppercase tracking-widest">#{deposit.userId}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={cn(
                      "px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border",
                      deposit.method === 'bkash' ? "bg-pink-500/10 text-pink-500 border-pink-500/10" :
                      deposit.method === 'nagad' ? "bg-orange-500/10 text-orange-500 border-orange-500/10" : "bg-purple-500/10 text-purple-500 border-purple-500/10"
                    )}>
                      {deposit.method}
                    </div>
                    <span className="text-xs text-gray-400 font-bold tracking-widest">{deposit.number}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-black text-brand leading-none mb-1.5">{formatCurrency(deposit.amount)}</p>
                  <div className="flex items-center gap-2 justify-end">
                    <p className="text-[9px] text-gray-600 font-black uppercase tracking-widest">{deposit.timestamp}</p>
                    <button 
                      onClick={() => handleDelete(deposit.id)}
                      className="p-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-lg transition-all border border-red-500/10"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-black/20">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest mb-1.5">Transaction ID</p>
                    <p className="text-sm font-mono font-bold text-white tracking-[0.2em]">{deposit.txId}</p>
                  </div>
                  <button className="p-3 bg-white/5 rounded-xl text-gray-400 hover:text-white transition-all border border-white/5">
                    <ExternalLink size={16} />
                  </button>
                </div>

                {deposit.status === 'pending' ? (
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => handleStatusChange(deposit.id, 'rejected')}
                      className="flex items-center justify-center gap-2 bg-red-500/10 text-red-500 border border-red-500/10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all active:scale-95"
                    >
                      <XCircle size={16} /> বাতিল করুন
                    </button>
                    <button 
                      onClick={() => handleStatusChange(deposit.id, 'approved')}
                      className="flex items-center justify-center gap-2 bg-emerald-500 text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
                    >
                      <CheckCircle2 size={16} /> অনুমোদন দিন
                    </button>
                  </div>
                ) : (
                  <div className={cn(
                    "flex items-center justify-center gap-2 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest border",
                    deposit.status === 'approved' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/10" : "bg-red-500/10 text-red-500 border-red-500/10"
                  )}>
                    {deposit.status === 'approved' ? (
                      <><CheckCircle2 size={16} /> অনুমোদিত</>
                    ) : (
                      <><XCircle size={16} /> বাতিল করা হয়েছে</>
                    )}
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

export default AdminDeposits;
