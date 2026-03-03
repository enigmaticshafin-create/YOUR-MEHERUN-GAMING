import React, { useState } from 'react';
import { MOCK_TOURNAMENTS } from '../lib/mockData';
import TournamentCard from '../components/TournamentCard';
import { Search, Filter, Youtube, Facebook, Music2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';

interface MatchesProps {
  onJoinClick: () => void;
}

const Matches: React.FC<MatchesProps> = ({ onJoinClick }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'UPCOMING' | 'ONGOING' | 'COMPLETED'>('UPCOMING');
  
  const filteredMatches = MOCK_TOURNAMENTS.filter(t => t.status === activeTab);

  return (
    <div className="pb-24">
      <div className="px-4 py-4 sticky top-16 z-30 bg-black/80 backdrop-blur-md">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
          <input
            type="text"
            placeholder="Search tournaments..."
            className="w-full bg-surface-light border border-white/5 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-brand/50 transition-colors"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 text-brand">
            <Filter size={16} />
          </button>
        </div>

        <div className="flex gap-2">
          {['UPCOMING', 'ONGOING', 'COMPLETED'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={cn(
                "flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                activeTab === tab 
                  ? "bg-brand text-white shadow-lg shadow-brand/20" 
                  : "bg-surface-light text-gray-500 border border-white/5"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 space-y-4 mt-2">
        {filteredMatches.length > 0 ? (
          filteredMatches.map((tournament) => (
            <TournamentCard key={tournament.id} tournament={tournament} onJoinClick={onJoinClick} />
          ))
        ) : (
          <div className="py-20 text-center">
            <div className="bg-surface-light w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/5">
              <Search size={24} className="text-gray-600" />
            </div>
            <h3 className="text-gray-400 font-bold uppercase text-sm">No matches found</h3>
            <p className="text-gray-600 text-[10px] mt-1 uppercase">Try changing your filters</p>
          </div>
        )}
      </div>

      {/* Social Media Section (Instance 2) */}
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

export default Matches;
