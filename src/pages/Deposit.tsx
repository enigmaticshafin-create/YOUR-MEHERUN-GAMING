import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Check, Copy, Send, Wallet, CreditCard, Landmark, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { cn, formatCurrency } from '../lib/utils';

const Deposit = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<'bkash' | 'nagad' | 'rocket' | null>(null);
  const [formData, setFormData] = useState({ number: '', txId: '' });
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const PAYMENT_NUMBER = '01618215450';

  const handleCopy = () => {
    navigator.clipboard.writeText(PAYMENT_NUMBER);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 text-center">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-green-500/30"
        >
          <Check size={48} className="text-white" />
        </motion.div>
        <h2 className="text-3xl font-black uppercase tracking-tighter mb-6 text-white">Application Submitted!</h2>
        <div className="bg-surface-light p-8 rounded-[2.5rem] border border-white/5 shadow-xl max-w-sm">
          <p className="text-brand text-sm font-black uppercase leading-relaxed">
            {t('addCashSuccess')}
          </p>
        </div>
        <button 
          onClick={() => navigate('/wallet')}
          className="mt-12 bg-white text-black px-12 py-4 rounded-full font-black uppercase tracking-widest text-sm active:scale-95 transition-transform"
        >
          Back to Wallet
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-6 pb-24">
      <header className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => step > 1 ? setStep(step - 1) : navigate('/wallet')}
          className="p-3 bg-surface-light rounded-xl border border-white/5 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-xl font-black uppercase tracking-tighter">{t('depositTitle')}</h1>
          <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mt-0.5">Step {step} of 3</p>
        </div>
      </header>

      {/* "Ad" Banner */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-brand to-brand-dark p-4 rounded-2xl mb-8 flex items-center gap-4 border border-white/10 shadow-lg shadow-brand/20"
      >
        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center shrink-0">
          <Sparkles className="text-white" size={20} />
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-white/70">Special Offer</p>
          <p className="text-xs font-black uppercase text-white">{t('depositBonus')}</p>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="text-center py-12">
              <label className="text-xs font-black text-gray-500 uppercase tracking-[0.2em] mb-4 block">{t('enterAmount')}</label>
              <div className="relative inline-block">
                <span className="absolute -left-8 top-1/2 -translate-y-1/2 text-4xl font-black text-brand">৳</span>
                <input 
                  type="number" 
                  autoFocus
                  placeholder="0"
                  className="bg-transparent text-6xl font-black text-center w-full outline-none placeholder:text-white/10 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[100, 200, 500, 1000].map((val) => (
                <button 
                  key={val}
                  onClick={() => setAmount(val.toString())}
                  className="bg-surface-light border border-white/5 py-3 rounded-xl text-xs font-black hover:border-brand transition-colors"
                >
                  +{val}
                </button>
              ))}
            </div>

            <button 
              disabled={!amount || Number(amount) <= 0}
              onClick={() => setStep(2)}
              className="w-full bg-brand disabled:opacity-50 disabled:grayscale text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-brand/20 active:scale-95 transition-all"
            >
              {t('next')}
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div 
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h2 className="text-xs font-black text-gray-500 uppercase tracking-[0.2em] mb-6 px-1">{t('selectMethod')}</h2>
            <div className="space-y-3">
              {(['bkash', 'nagad', 'rocket'] as const).map((m) => (
                <button 
                  key={m}
                  onClick={() => setMethod(m)}
                  className={cn(
                    "w-full p-6 rounded-3xl border transition-all flex items-center justify-between group",
                    method === m ? "bg-brand border-brand text-white" : "bg-surface-light border-white/5 text-gray-400"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center transition-colors",
                      method === m ? "bg-white/20" : "bg-black/40"
                    )}>
                      {m === 'bkash' && <Wallet size={24} />}
                      {m === 'nagad' && <CreditCard size={24} />}
                      {m === 'rocket' && <Landmark size={24} />}
                    </div>
                    <span className="text-sm font-black uppercase tracking-widest">{t(m)}</span>
                  </div>
                  <div className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                    method === m ? "border-white bg-white" : "border-white/10"
                  )}>
                    {method === m && <Check size={14} className="text-brand" />}
                  </div>
                </button>
              ))}
            </div>

            <button 
              disabled={!method}
              onClick={() => setStep(3)}
              className="w-full bg-brand disabled:opacity-50 disabled:grayscale text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-brand/20 mt-8 active:scale-95 transition-all"
            >
              {t('next')}
            </button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div 
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="bg-surface-light p-6 rounded-3xl border border-white/5">
              <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-4">Payment Instructions</p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-brand/20 text-brand rounded-full flex items-center justify-center text-[10px] font-black shrink-0 mt-0.5">1</div>
                  <p className="text-[11px] font-bold text-gray-300 leading-relaxed">
                    Open your <span className="text-white uppercase">{method}</span> app and select <span className="text-white">Send Money</span>.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-brand/20 text-brand rounded-full flex items-center justify-center text-[10px] font-black shrink-0 mt-0.5">2</div>
                  <div className="flex-1">
                    <p className="text-[11px] font-bold text-gray-300 leading-relaxed mb-3">
                      Send <span className="text-brand font-black">{formatCurrency(Number(amount))}</span> to this number:
                    </p>
                    <div className="flex items-center justify-between bg-black/40 p-4 rounded-2xl border border-white/5">
                      <span className="text-xl font-black tracking-widest">{PAYMENT_NUMBER}</span>
                      <button 
                        onClick={handleCopy}
                        className={cn(
                          "p-2 rounded-lg transition-all",
                          copied ? "bg-green-500 text-white" : "bg-brand text-white"
                        )}
                      >
                        {copied ? <Check size={18} /> : <Copy size={18} />}
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-brand/20 text-brand rounded-full flex items-center justify-center text-[10px] font-black shrink-0 mt-0.5">3</div>
                  <p className="text-[11px] font-bold text-gray-300 leading-relaxed">
                    Copy the <span className="text-white">Transaction ID</span> and enter it below.
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1 mb-2 block">{t('yourNumber')}</label>
                <input 
                  required
                  type="tel" 
                  placeholder="01XXXXXXXXX"
                  className="w-full bg-surface-light border border-white/5 p-4 rounded-2xl text-white font-bold focus:border-brand outline-none transition-colors"
                  value={formData.number}
                  onChange={e => setFormData({...formData, number: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1 mb-2 block">{t('transactionId')}</label>
                <input 
                  required
                  type="text" 
                  placeholder="8X92K..."
                  className="w-full bg-surface-light border border-white/5 p-4 rounded-2xl text-white font-bold focus:border-brand outline-none transition-colors"
                  value={formData.txId}
                  onChange={e => setFormData({...formData, txId: e.target.value})}
                />
              </div>
              <button type="submit" className="w-full bg-brand text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-brand/20 flex items-center justify-center gap-2 mt-4 active:scale-95 transition-all">
                <Send size={18} /> {t('submit')}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Deposit;
