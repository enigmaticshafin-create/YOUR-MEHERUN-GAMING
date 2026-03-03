import React, { useState } from 'react';
import { MOCK_USER } from '../lib/mockData';
import { formatCurrency, cn } from '../lib/utils';
import { Plus, Landmark, Copy, Check, ArrowLeft, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Wallet = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [view, setView] = useState<'main' | 'withdraw'>('main');
  const [method, setMethod] = useState<'bkash' | 'nagad' | 'rocket' | 'fload' | null>(null);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ number: '', txId: '', amount: '' });

  const PAYMENT_NUMBER = '01618215450';

  const handleCopy = () => {
    navigator.clipboard.writeText(PAYMENT_NUMBER);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    
    // Attempt to open app (simulated or deep link if known)
    // For bKash/Nagad, we can't reliably open the app from web without specific SDKs, 
    // but we can show a message or use a generic intent if on mobile.
    if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      // Best effort deep link attempts (these are common but not guaranteed)
      if (method === 'bkash') window.location.href = 'bkash://';
      else if (method === 'nagad') window.location.href = 'nagad://';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, this would send to admin panel
  };

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-green-500/30"
        >
          <Check size={48} className="text-white" />
        </motion.div>
        <h2 className="text-3xl font-black uppercase tracking-tighter mb-6 text-white">Application Submitted!</h2>
        <div className="bg-surface-light p-8 rounded-[2.5rem] border border-white/5 shadow-xl">
          <p className="text-brand text-lg font-black uppercase leading-relaxed">
            {t('addCashSuccess')}
          </p>
        </div>
        <button 
          onClick={() => { setSubmitted(false); setView('main'); }}
          className="mt-12 bg-white text-black px-12 py-4 rounded-full font-black uppercase tracking-widest text-sm active:scale-95 transition-transform"
        >
          Back to Wallet
        </button>
      </div>
    );
  }

  return (
    <div className="pb-24 px-4">
      <AnimatePresence mode="wait">
        {view === 'main' ? (
          <motion.section 
            key="main"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="py-6"
          >
            <div className="bg-gradient-to-br from-brand to-brand-dark rounded-3xl p-8 shadow-2xl shadow-brand/30 relative overflow-hidden mb-8">
              <p className="text-white/70 text-xs font-bold uppercase tracking-widest mb-1">Total Balance</p>
              <h2 className="text-5xl font-black text-white mb-8">{formatCurrency(MOCK_USER.balance)}</h2>
              
              <div className="flex gap-4">
                <button 
                  onClick={() => navigate('/deposit')}
                  className="flex-1 bg-white text-black py-4 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 active:scale-95 transition-transform"
                >
                  <Plus size={18} /> {t('addCash')}
                </button>
                <button 
                  onClick={() => setView('withdraw')}
                  className="flex-1 bg-black/20 backdrop-blur-md text-white py-4 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 active:scale-95 transition-transform border border-white/10"
                >
                  <Landmark size={18} /> {t('withdraw')}
                </button>
              </div>
            </div>

            {/* Ad Banner on Wallet too */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => navigate('/deposit')}
              className="bg-surface-light p-4 rounded-3xl border border-white/5 mb-8 flex items-center gap-4 cursor-pointer hover:bg-white/5 transition-colors"
            >
              <div className="w-12 h-12 bg-brand/20 rounded-2xl flex items-center justify-center shrink-0">
                <Sparkles className="text-brand" size={24} />
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-black uppercase tracking-widest text-brand mb-0.5">Deposit Bonus</p>
                <p className="text-xs font-bold text-white leading-tight">{t('depositBonus')}</p>
              </div>
              <Plus size={20} className="text-gray-500" />
            </motion.div>

            <div className="bg-surface-light p-6 rounded-3xl border border-white/5 text-center">
              <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Account Status</p>
              <h3 className="text-lg font-black text-white mt-1 uppercase">Verified Account</h3>
              <div className="mt-4 flex justify-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] text-green-500 font-black uppercase">System Online</span>
              </div>
            </div>
          </motion.section>
        ) : (
          <motion.section 
            key="withdraw"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="py-6"
          >
            <button onClick={() => setView('main')} className="flex items-center gap-2 text-gray-400 mb-6 hover:text-white transition-colors">
              <ArrowLeft size={20} /> <span className="text-xs font-black uppercase tracking-widest">Back</span>
            </button>

            <h2 className="text-2xl font-black uppercase tracking-tighter mb-6">{t('withdraw')}</h2>

            <div className="grid grid-cols-3 gap-3 mb-8">
              {(['bkash', 'nagad', 'fload'] as const).map((m) => (
                <button 
                  key={m}
                  onClick={() => setMethod(m)}
                  className={cn(
                    "p-4 rounded-2xl border transition-all flex flex-col items-center gap-2",
                    method === m ? "bg-brand border-brand text-white" : "bg-surface-light border-white/5 text-gray-400"
                  )}
                >
                  <span className="text-[10px] font-black uppercase tracking-tighter">{t(m)}</span>
                </button>
              ))}
            </div>

            {method && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div className="bg-brand/10 border border-brand/20 p-4 rounded-2xl">
                  <p className="text-[10px] text-brand font-black uppercase leading-relaxed">
                    {t('withdrawSuccess')}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1 mb-2 block">{t('yourNumber')}</label>
                    <input 
                      required
                      type="tel" 
                      placeholder="01XXXXXXXXX"
                      className="w-full bg-surface-light border border-white/5 p-4 rounded-2xl text-white font-bold focus:border-brand outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1 mb-2 block">Amount (BDT)</label>
                    <input 
                      required
                      type="number" 
                      min="50"
                      max="5000"
                      placeholder="Min 50 - Max 5000"
                      className="w-full bg-surface-light border border-white/5 p-4 rounded-2xl text-white font-bold focus:border-brand outline-none transition-colors"
                    />
                    <div className="flex justify-between mt-2 px-1">
                      <span className="text-[8px] text-gray-500 font-black uppercase">{t('minWithdraw')}</span>
                      <span className="text-[8px] text-gray-500 font-black uppercase">{t('maxWithdraw')}</span>
                    </div>
                  </div>
                  <button type="submit" className="w-full bg-brand text-white py-4 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-brand/20 flex items-center justify-center gap-2">
                    <Landmark size={18} /> {t('withdraw')}
                  </button>
                </form>
              </motion.div>
            )}
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Wallet;
