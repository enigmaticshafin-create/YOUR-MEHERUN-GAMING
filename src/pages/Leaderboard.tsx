import React from 'react';
import { Trophy, Medal, Crown } from 'lucide-react';
import { cn, formatCurrency } from '../lib/utils';

const Leaderboard = () => {
  const players: any[] = [];

  return (
    <div className="pb-24 px-4">
      {players.length > 0 ? (
        <>
          <section className="py-6">
            <div className="flex items-end justify-center gap-4 mb-12 mt-8">
              {/* Rank 2 */}
              {players[1] && (
                <div className="flex flex-col items-center">
                  <div className="relative mb-2">
                    <img src={players[1].avatar} className="w-16 h-16 rounded-full border-4 border-gray-400 p-0.5" referrerPolicy="no-referrer" />
                    <div className="absolute -top-2 -right-2 bg-gray-400 text-black w-6 h-6 rounded-full flex items-center justify-center font-black text-xs">2</div>
                  </div>
                  <p className="text-[10px] font-black text-white uppercase truncate w-20 text-center">{players[1].name}</p>
                  <div className="h-16 w-16 bg-gray-400/20 rounded-t-xl mt-2 border-t border-x border-gray-400/30" />
                </div>
              )}

              {/* Rank 1 */}
              {players[0] && (
                <div className="flex flex-col items-center">
                  <Crown className="text-yellow-500 mb-1" size={24} />
                  <div className="relative mb-2">
                    <img src={players[0].avatar} className="w-20 h-20 rounded-full border-4 border-yellow-500 p-0.5" referrerPolicy="no-referrer" />
                    <div className="absolute -top-2 -right-2 bg-yellow-500 text-black w-7 h-7 rounded-full flex items-center justify-center font-black text-sm">1</div>
                  </div>
                  <p className="text-xs font-black text-white uppercase truncate w-24 text-center">{players[0].name}</p>
                  <div className="h-24 w-20 bg-yellow-500/20 rounded-t-xl mt-2 border-t border-x border-yellow-500/30" />
                </div>
              )}

              {/* Rank 3 */}
              {players[2] && (
                <div className="flex flex-col items-center">
                  <div className="relative mb-2">
                    <img src={players[2].avatar} className="w-14 h-14 rounded-full border-4 border-amber-700 p-0.5" referrerPolicy="no-referrer" />
                    <div className="absolute -top-2 -right-2 bg-amber-700 text-white w-5 h-5 rounded-full flex items-center justify-center font-black text-[10px]">3</div>
                  </div>
                  <p className="text-[10px] font-black text-white uppercase truncate w-16 text-center">{players[2].name}</p>
                  <div className="h-12 w-14 bg-amber-700/20 rounded-t-xl mt-2 border-t border-x border-amber-700/30" />
                </div>
              )}
            </div>
          </section>

          <section className="space-y-3">
            {players.slice(3).map((player) => (
              <div key={player.rank} className="bg-surface-light p-4 rounded-2xl border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-black text-gray-500 w-4">{player.rank}</span>
                  <img src={player.avatar} className="w-10 h-10 rounded-full border border-white/10" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-tight">{player.name}</h4>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">{player.kills} Kills</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-brand">{formatCurrency(player.earnings)}</p>
                  <p className="text-[8px] text-gray-500 font-black uppercase tracking-tighter">Earnings</p>
                </div>
              </div>
            ))}
          </section>
        </>
      ) : (
        <div className="py-20 text-center">
          <div className="bg-surface-light w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/5">
            <Trophy size={24} className="text-gray-600" />
          </div>
          <h3 className="text-gray-400 font-bold uppercase text-sm">No rankings yet</h3>
          <p className="text-gray-600 text-[10px] mt-1 uppercase">Be the first to climb the leaderboard!</p>
        </div>
      )}
    </div>
  );
};

export default Leaderboard;
