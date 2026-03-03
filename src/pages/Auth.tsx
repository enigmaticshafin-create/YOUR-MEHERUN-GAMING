import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, User, Phone, UserPlus, LogIn, ShieldCheck, Chrome } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';

interface AuthProps {
  onLogin: (user: any) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const { t } = useLanguage();
  const [isLogin, setIsLogin] = useState(true);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    username: '',
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '+880',
    password: '',
    confirmPassword: '',
    referrer: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === 'phoneNumber' && !value.startsWith('+880')) {
      return;
    }
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      // Mock login
      onLogin({
        id: 'u1',
        username: formData.username || 'New Warrior',
        firstName: '',
        lastName: '',
        email: formData.email || '',
        phoneNumber: '+880',
        balance: 0,
        matchesPlayed: 0,
        totalKills: 0,
        totalEarnings: 0,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.username || 'New'}`,
        twoFactorEnabled: false,
      });
    } else {
      if (step < 3) {
        setStep(step + 1);
      } else {
        // Mock sign up
        onLogin({
          id: 'u2',
          ...formData,
          balance: formData.referrer ? 1 : 0,
          matchesPlayed: 0,
          totalKills: 0,
          totalEarnings: 0,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.username}`,
          twoFactorEnabled: false,
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-6 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-surface-light rounded-3xl p-8 border border-white/5 shadow-2xl"
      >
        <div className="text-center mb-8">
          <h1 className="text-2xl font-black text-white uppercase tracking-tighter">
            YOURS MEHERUN <span className="text-brand">GAMING</span>
          </h1>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-2">
            {isLogin ? 'Login to your account' : 'Create your account'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <AnimatePresence mode="wait">
            {isLogin ? (
              <motion.div
                key="login"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-4"
              >
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    type="text"
                    name="username"
                    placeholder="Username or Email"
                    required
                    className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-brand transition-colors"
                    value={formData.username}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    required
                    className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-brand transition-colors"
                    value={formData.password}
                    onChange={handleInputChange}
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={`signup-step-${step}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                {step === 1 && (
                  <>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                      <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        required
                        className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-brand transition-colors"
                        value={formData.username}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        name="firstName"
                        placeholder="First Name"
                        required
                        className="w-full bg-black border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand transition-colors"
                        value={formData.firstName}
                        onChange={handleInputChange}
                      />
                      <input
                        type="text"
                        name="lastName"
                        placeholder="Last Name"
                        required
                        className="w-full bg-black border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand transition-colors"
                        value={formData.lastName}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                      <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        required
                        className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-brand transition-colors"
                        value={formData.email}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                      <input
                        type="tel"
                        name="phoneNumber"
                        placeholder="Phone Number"
                        required
                        className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-brand transition-colors"
                        value={formData.phoneNumber}
                        onChange={handleInputChange}
                      />
                    </div>
                  </>
                )}
                {step === 2 && (
                  <>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                      <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        required
                        className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-brand transition-colors"
                        value={formData.password}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                      <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        required
                        className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-brand transition-colors"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                      />
                    </div>
                  </>
                )}
                {step === 3 && (
                  <div className="relative">
                    <UserPlus className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input
                      type="text"
                      name="referrer"
                      placeholder="Referrer Username (Optional)"
                      className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-brand transition-colors"
                      value={formData.referrer}
                      onChange={handleInputChange}
                    />
                    <p className="text-[10px] text-brand font-bold mt-2 uppercase tracking-wider">
                      Earn 1 Taka for each referral!
                    </p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            className="w-full bg-brand hover:bg-brand-dark text-white py-4 rounded-xl font-black uppercase tracking-widest text-xs shadow-lg shadow-brand/20 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            {isLogin ? (
              <><LogIn size={16} /> {t('loginNow')}</>
            ) : (
              step === 3 ? t('signUp') : 'Next Step'
            )}
          </button>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setStep(1);
              }}
              className="text-xs font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-widest"
            >
              {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login"}
            </button>
          </div>
        </form>
      </motion.div>

      <div className="mt-8 flex items-center gap-2 text-gray-600">
        <ShieldCheck size={16} />
        <span className="text-[10px] font-bold uppercase tracking-widest">Secure 256-bit Encryption</span>
      </div>
    </div>
  );
};

export default Auth;
