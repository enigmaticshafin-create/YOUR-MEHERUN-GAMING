import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'bn';

interface Translations {
  [key: string]: {
    en: string;
    bn: string;
  };
}

export const translations: Translations = {
  welcome: { en: 'Welcome, Warrior', bn: 'স্বাগতম, যোদ্ধা' },
  hello: { en: 'Hello', bn: 'হ্যালো' },
  home: { en: 'Home', bn: 'হোম' },
  matches: { en: 'Matches', bn: 'ম্যাচ' },
  leaderboard: { en: 'Leaderboard', bn: 'লিডারবোর্ড' },
  wallet: { en: 'Wallet', bn: 'ওয়ালেট' },
  profile: { en: 'Profile', bn: 'প্রোফাইল' },
  joinNow: { en: 'Join Now', bn: 'এখনই যোগ দিন' },
  prizePool: { en: 'Prize Pool', bn: 'পুরস্কারের পরিমাণ' },
  entryFee: { en: 'Entry Fee', bn: 'প্রবেশ ফি' },
  perKill: { en: 'Per Kill', bn: 'প্রতি কিল' },
  slotsFilled: { en: 'Slots Filled', bn: 'স্লট পূর্ণ' },
  featuredMatches: { en: 'Featured Matches', bn: 'সেরা ম্যাচগুলো' },
  viewAll: { en: 'View All', bn: 'সব দেখুন' },
  whyChooseUs: { en: 'Why choose YOURS MEHERUN GAMING?', bn: 'কেন YOURS MEHERUN GAMING বেছে নেবেন?' },
  fairPlayTitle: { en: 'Fair Play', bn: 'ফেয়ার প্লে' },
  fairPlayDesc: { en: 'We use advanced anti-cheat systems to ensure a fair environment for everyone.', bn: 'আমরা সবার জন্য একটি সুষ্ঠু পরিবেশ নিশ্চিত করতে উন্নত অ্যান্টি-চিট সিস্টেম ব্যবহার করি।' },
  fastPayoutTitle: { en: 'Fast Payouts', bn: 'দ্রুত পেমেন্ট' },
  fastPayoutDesc: { en: 'Get your winnings instantly in your wallet and withdraw with ease.', bn: 'আপনার জেতা টাকা তাৎক্ষণিকভাবে ওয়ালেটে পান এবং সহজে তুলে নিন।' },
  supportTitle: { en: '24/7 Support', bn: '২৪/৭ সাপোর্ট' },
  supportDesc: { en: 'Our dedicated team is always here to help you with any issues.', bn: 'যেকোনো সমস্যায় আমাদের টিম সব সময় আপনার পাশে আছে।' },
  regionTitle: { en: 'Bangladesh Support', bn: 'বাংলাদেশ সাপোর্ট' },
  regionDesc: { en: 'We support players from Bangladesh with easy BDT transactions.', bn: 'আমরা সহজ BDT লেনদেনের মাধ্যমে বাংলাদেশের খেলোয়াড়দের সাপোর্ট করি।' },
  loginNow: { en: 'Login Now', bn: 'লগইন করুন' },
  signUp: { en: 'Sign Up', bn: 'সাইন আপ' },
  close: { en: 'Close', bn: 'বন্ধ করুন' },
  contactUs: { en: 'Contact Us', bn: 'আমাদের সাথে যোগাযোগ করুন' },
  followUs: { en: 'Follow Us', bn: 'আমাদের ফলো করুন' },
  youtube: { en: 'YouTube', bn: 'ইউটিউব' },
  facebook: { en: 'Facebook', bn: 'ফেসবুক' },
  tiktok: { en: 'TikTok', bn: 'টিকটক' },
  addCash: { en: 'Add Cash', bn: 'টাকা যোগ করুন' },
  withdraw: { en: 'Withdraw', bn: 'টাকা তুলুন' },
  bkash: { en: 'bKash', bn: 'বিকাশ' },
  nagad: { en: 'Nagad', bn: 'নগদ' },
  rocket: { en: 'Rocket', bn: 'রকেট' },
  fload: { en: 'F-load', bn: 'ফ্লেক্সিলোড' },
  copy: { en: 'Copy', bn: 'কপি' },
  copied: { en: 'Copied', bn: 'কপি হয়েছে' },
  submit: { en: 'Submit', bn: 'সাবমিট' },
  transactionId: { en: 'Transaction ID', bn: 'ট্রানজেকশন আইডি' },
  yourNumber: { en: 'Your Number', bn: 'আপনার নম্বর' },
  addCashSuccess: { en: 'Your application will be checked by the admin panel and, God willing, within 24 hours, the balance will be added to your account.', bn: 'আপনার আবেদনটি অ্যাডমিন প্যানেল দ্বারা যাচাই করা হবে এবং ইনশাআল্লাহ ২৪ ঘণ্টার মধ্যে ব্যালেন্স আপনার অ্যাকাউন্টে যোগ করা হবে।' },
  withdrawSuccess: { en: 'The withdrawal will be completed within 24 hours to your account.', bn: '২৪ ঘণ্টার মধ্যে আপনার অ্যাকাউন্টে টাকা পৌঁছে যাবে।' },
  minWithdraw: { en: 'Minimum withdrawal is 50 BDT', bn: 'সর্বনিম্ন উত্তোলন ৫০ টাকা' },
  maxWithdraw: { en: 'Maximum withdrawal is 5,000 BDT', bn: 'সর্বোচ্চ উত্তোলন ৫,০০০ টাকা' },
  depositTitle: { en: 'Deposit Cash', bn: 'টাকা জমা দিন' },
  enterAmount: { en: 'Enter Amount', bn: 'পরিমাণ লিখুন' },
  selectMethod: { en: 'Select Payment Method', bn: 'পেমেন্ট পদ্ধতি নির্বাচন করুন' },
  depositBonus: { en: 'Get 10% Extra on first deposit!', bn: 'প্রথম জমার উপর ১০% অতিরিক্ত বোনাস পান!' },
  next: { en: 'Next', bn: 'পরবর্তী' },
  back: { en: 'Back', bn: 'ফিরে যান' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
