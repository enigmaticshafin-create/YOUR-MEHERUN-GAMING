import React from 'react';
import { Users, MapPin, Sword, Clock } from 'lucide-react';
import { Tournament } from '../types';
import { formatCurrency, cn } from '../lib/utils';
import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';

interface Props {
  tournament: Tournament;
  onJoinClick?: () => void;
}

const TournamentCard: React.FC<Props> = ({ tournament, onJoinClick }) => {
  const { t } = useLanguage();
  const isFull = tournament.filledSlots >= tournament.slots;
  const progress = (tournament.filledSlots / tournament.slots) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-surface-light rounded-2xl overflow-hidden border border-white/5 group"
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={tournament.image}
          alt={tournament.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
        
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="bg-brand text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase">
            {tournament.type}
          </span>
          <span className="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase flex items-center gap-1">
            <MapPin size={10} /> {tournament.map}
          </span>
        </div>

        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-lg font-bold text-white leading-tight">{tournament.title}</h3>
          <div className="flex items-center gap-3 mt-1 text-gray-300 text-[10px] font-medium uppercase tracking-wider">
            <span className="flex items-center gap-1">
              <Clock size={10} /> {new Date(tournament.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            <span className="flex items-center gap-1">
              <Sword size={10} /> {tournament.perKill}/{t('perKill')}
            </span>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex justify-between items-end mb-4">
          <div>
            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-0.5">{t('prizePool')}</p>
            <p className="text-xl font-black text-brand">{formatCurrency(tournament.prizePool)}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-0.5">{t('entryFee')}</p>
            <p className="text-lg font-bold text-white">{formatCurrency(tournament.entryFee)}</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider">
            <span className="text-gray-400">{t('slotsFilled')}</span>
            <span className={cn(isFull ? "text-red-500" : "text-brand")}>
              {tournament.filledSlots}/{tournament.slots}
            </span>
          </div>
          <div className="h-1.5 bg-black rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className={cn(
                "h-full rounded-full",
                isFull ? "bg-red-500" : "bg-brand"
              )}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TournamentCard;
