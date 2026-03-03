import React from 'react';
import { MOCK_TOURNAMENTS } from '../lib/mockData';
import TournamentCard from '../components/TournamentCard';
import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { ShieldCheck, Zap, Trophy, Users, Globe, Coins, Youtube, Facebook, Music2, MessageCircle } from 'lucide-react';
import { cn } from '../lib/utils';

interface DashboardProps {
  onJoinClick: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onJoinClick }) => {
  const { t } = useLanguage();
  const upcomingMatches = MOCK_TOURNAMENTS.filter(t => t.status === 'UPCOMING');

  return (
    <div className="pb-24">
      {/* Hero Banner - Unique FF Feature (Booyah/Character) */}
      <section className="px-4 py-6">
        <div className="relative h-56 rounded-3xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop"
            alt="Free Fire Booyah"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-6">
            <h2 className="text-3xl font-black text-white leading-tight">
              WELCOME <span className="text-brand">TOURNAMENT</span>
            </h2>
          </div>
        </div>
      </section>

      {/* Region & Currency Support Section */}
      <section className="px-4 mb-8">
        <div className="bg-surface-light rounded-2xl p-4 border border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex">
              <img src="https://flagcdn.com/w40/bd.png" alt="Bangladesh" className="w-8 h-8 rounded-full border-2 border-black object-cover" />
            </div>
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-tight">{t('regionTitle')}</h4>
              <p className="text-[9px] text-gray-500 font-bold uppercase mt-0.5">{t('regionDesc')}</p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <div className="bg-brand/10 p-2 rounded-lg">
              <Coins size={16} className="text-brand" />
            </div>
            <span className="text-[10px] font-black text-brand mt-1">BDT</span>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="px-4 mb-8">
        <h2 className="text-lg font-black uppercase tracking-tight mb-4 flex items-center gap-2">
          <Globe size={20} className="text-brand" /> {t('whyChooseUs')}
        </h2>
        <div className="grid grid-cols-1 gap-3">
          {[
            { icon: ShieldCheck, title: t('fairPlayTitle'), desc: t('fairPlayDesc'), color: 'bg-green-500/10 text-green-500' },
            { icon: Zap, title: t('fastPayoutTitle'), desc: t('fastPayoutDesc'), color: 'bg-yellow-500/10 text-yellow-500' },
            { icon: Users, title: t('supportTitle'), desc: t('supportDesc'), color: 'bg-blue-500/10 text-blue-500' },
          ].map((item, i) => (
            <div key={i} className="bg-surface-light p-4 rounded-2xl border border-white/5 flex gap-4">
              <div className={cn("p-3 rounded-xl h-fit", item.color)}>
                <item.icon size={20} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white uppercase">{item.title}</h4>
                <p className="text-[10px] text-gray-500 font-medium mt-1 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Tournaments */}
      <section className="px-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-black uppercase tracking-tight">{t('featuredMatches')}</h2>
          <button className="text-brand text-xs font-bold uppercase">{t('viewAll')}</button>
        </div>
        <div className="space-y-4">
          {upcomingMatches.slice(0, 3).map((tournament) => (
            <TournamentCard key={tournament.id} tournament={tournament} onJoinClick={onJoinClick} />
          ))}
        </div>
      </section>

      {/* Social Media & Contact */}
      <section className="px-4 mt-12 mb-8">
        <h2 className="text-lg font-black uppercase tracking-tight mb-4">{t('followUs')}</h2>
        <div className="grid grid-cols-3 gap-3">
          <a 
            href="https://www.youtube.com/@YourMeherungaming" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-surface-light p-4 rounded-2xl border border-white/5 flex flex-col items-center gap-2 hover:bg-white/5 transition-colors"
          >
            <div className="p-2 rounded-full bg-red-600/10 text-red-600">
              <Youtube size={20} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-tighter">{t('youtube')}</span>
          </a>
          <a 
            href="https://www.facebook.com/your.meherun.gaming/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-surface-light p-4 rounded-2xl border border-white/5 flex flex-col items-center gap-2 hover:bg-white/5 transition-colors"
          >
            <div className="p-2 rounded-full bg-blue-600/10 text-blue-600">
              <Facebook size={20} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-tighter">{t('facebook')}</span>
          </a>
          <a 
            href="https://www.tiktok.com/@wanted_meherun" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-surface-light p-4 rounded-2xl border border-white/5 flex flex-col items-center gap-2 hover:bg-white/5 transition-colors"
          >
            <div className="p-2 rounded-full bg-white/10 text-white">
              <Music2 size={20} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-tighter">{t('tiktok')}</span>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
