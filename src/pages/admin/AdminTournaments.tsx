import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Trash2, Edit2, ArrowLeft, Save, X, Image as ImageIcon, Calendar, Clock, Sword, Trophy, Users, MapPin, Search, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MOCK_TOURNAMENTS } from '../../lib/mockData';
import { Tournament } from '../../types';
import { formatCurrency } from '../../lib/utils';

const AdminTournaments = () => {
  const navigate = useNavigate();
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  useEffect(() => {
    const saved = localStorage.getItem('ff_tournaments');
    if (saved) {
      setTournaments(JSON.parse(saved));
    } else {
      setTournaments(MOCK_TOURNAMENTS);
      localStorage.setItem('ff_tournaments', JSON.stringify(MOCK_TOURNAMENTS));
    }
  }, []);

  const saveToStorage = (data: Tournament[]) => {
    setTournaments(data);
    localStorage.setItem('ff_tournaments', JSON.stringify(data));
  };

  const [newTournament, setNewTournament] = useState<Partial<Tournament>>({
    title: '',
    type: 'SQUAD',
    map: 'BERMUDA',
    prizePool: 0,
    entryFee: 0,
    perKill: 0,
    startTime: new Date().toISOString(),
    slots: 48,
    filledSlots: 0,
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop',
    status: 'UPCOMING'
  });

  const handleDelete = (id: string) => {
    if (window.confirm('আপনি কি নিশ্চিত যে আপনি এই ম্যাচটি মুছে ফেলতে চান?')) {
      const updated = tournaments.filter(t => t.id !== id);
      saveToStorage(updated);
    }
  };

  const handleClearAll = () => {
    if (window.confirm('আপনি কি নিশ্চিত যে আপনি সমস্ত ম্যাচ মুছে ফেলতে চান?')) {
      saveToStorage([]);
    }
  };

  const handleSave = (id: string, updated: Partial<Tournament>) => {
    const newData = tournaments.map(t => t.id === id ? { ...t, ...updated } : t);
    saveToStorage(newData);
    setIsEditing(null);
  };

  const handleAdd = () => {
    const id = `t${Date.now()}`;
    const updated = [...tournaments, { ...newTournament, id } as Tournament];
    saveToStorage(updated);
    setShowAddModal(false);
    setNewTournament({
      title: '',
      type: 'SQUAD',
      map: 'BERMUDA',
      prizePool: 0,
      entryFee: 0,
      perKill: 0,
      startTime: new Date().toISOString(),
      slots: 48,
      filledSlots: 0,
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop',
      status: 'UPCOMING'
    });
  };

  const filteredTournaments = tournaments.filter(t => 
    t.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          <h1 className="text-2xl font-black uppercase tracking-tighter leading-none">ম্যাচ <span className="text-brand">ম্যানেজার</span></h1>
          <p className="text-[9px] text-gray-500 font-black uppercase tracking-[0.2em] mt-1">ম্যাচ তৈরি, এডিট ও ডিলিট করুন</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handleClearAll}
            className="p-3 bg-red-500/10 text-red-500 rounded-xl border border-red-500/10 hover:bg-red-500 hover:text-white transition-all"
            title="সব মুছুন"
          >
            <Trash2 size={20} />
          </button>
          <button 
            onClick={() => setShowAddModal(true)}
            className="p-3 bg-brand text-white rounded-xl shadow-lg shadow-brand/20 active:scale-95 transition-transform"
          >
            <Plus size={20} />
          </button>
        </div>
      </header>

      {/* Search Bar */}
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
        <input 
          type="text" 
          placeholder="ম্যাচ খুঁজুন..."
          className="w-full bg-surface-light border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:border-brand outline-none transition-all"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        {filteredTournaments.length === 0 ? (
          <div className="text-center py-20 bg-surface-light/30 rounded-[2.5rem] border border-dashed border-white/10">
            <Trophy size={48} className="text-gray-700 mx-auto mb-4" />
            <p className="text-gray-500 font-black uppercase tracking-widest text-[10px]">কোন ম্যাচ পাওয়া যায়নি</p>
          </div>
        ) : (
          filteredTournaments.map((t) => (
            <motion.div 
              key={t.id}
              layout
              className="bg-surface-light/50 backdrop-blur-sm rounded-[2rem] border border-white/5 overflow-hidden group"
            >
              <div className="p-5 flex items-center gap-5">
                <div className="relative">
                  <img src={t.image} alt="" className="w-20 h-20 rounded-2xl object-cover border border-white/10" referrerPolicy="no-referrer" />
                  <div className="absolute -top-2 -right-2 bg-brand text-white text-[8px] font-black px-2 py-1 rounded-lg uppercase shadow-lg">
                    {t.type}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-black uppercase tracking-tight leading-tight mb-2">{t.title}</h3>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[9px] text-gray-500 font-black uppercase tracking-widest">
                    <span className="flex items-center gap-1.5"><Clock size={12} className="text-brand" /> {new Date(t.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    <span className="flex items-center gap-1.5"><Trophy size={12} className="text-brand" /> {formatCurrency(t.prizePool)}</span>
                    <span className="flex items-center gap-1.5"><Users size={12} className="text-brand" /> {t.filledSlots}/{t.slots}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <button 
                    onClick={() => setIsEditing(t.id)}
                    className="p-3 bg-white/5 text-gray-400 hover:text-white rounded-xl transition-all border border-white/5"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button 
                    onClick={() => handleDelete(t.id)}
                    className="p-3 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all border border-red-500/10"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              <AnimatePresence>
                {isEditing === t.id && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6 border-t border-white/5 pt-6 bg-black/20"
                  >
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black uppercase text-gray-500 ml-1">ম্যাচ টাইটেল</label>
                        <input 
                          type="text" 
                          defaultValue={t.title}
                          className="w-full bg-black border border-white/10 p-4 rounded-xl text-xs font-bold focus:border-brand outline-none"
                          onChange={(e) => t.title = e.target.value}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black uppercase text-gray-500 ml-1">প্রাইজ পুল</label>
                        <input 
                          type="number" 
                          defaultValue={t.prizePool}
                          className="w-full bg-black border border-white/10 p-4 rounded-xl text-xs font-bold focus:border-brand outline-none"
                          onChange={(e) => t.prizePool = Number(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button 
                        onClick={() => handleSave(t.id, t)}
                        className="flex-1 bg-brand text-white py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-brand/20 active:scale-95 transition-all"
                      >
                        <Save size={16} /> আপডেট করুন
                      </button>
                      <button 
                        onClick={() => setIsEditing(null)}
                        className="p-4 bg-white/5 text-gray-400 rounded-2xl border border-white/5"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))
        )}
      </div>

      {/* Add Tournament Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-6"
          >
            <div className="w-full max-w-md bg-surface-light rounded-[3rem] p-10 border border-white/5 shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-2xl font-black uppercase tracking-tighter leading-none">নতুন <span className="text-brand">ম্যাচ</span></h2>
                <button onClick={() => setShowAddModal(false)} className="text-gray-500 hover:text-white p-2 bg-white/5 rounded-full"><X size={24} /></button>
              </div>

              <div className="space-y-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-gray-500 ml-1">টুর্নামেন্টের নাম</label>
                  <input 
                    type="text" 
                    placeholder="যেমন: বারমুডা সানডে স্পেশাল"
                    className="w-full bg-black border border-white/10 p-5 rounded-2xl text-sm font-bold focus:border-brand outline-none"
                    value={newTournament.title}
                    onChange={(e) => setNewTournament({...newTournament, title: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-gray-500 ml-1">ধরণ</label>
                    <select 
                      className="w-full bg-black border border-white/10 p-5 rounded-2xl text-sm font-bold focus:border-brand outline-none appearance-none"
                      value={newTournament.type}
                      onChange={(e) => setNewTournament({...newTournament, type: e.target.value as any})}
                    >
                      <option value="SOLO">SOLO</option>
                      <option value="DUO">DUO</option>
                      <option value="SQUAD">SQUAD</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-gray-500 ml-1">ম্যাপ</label>
                    <select 
                      className="w-full bg-black border border-white/10 p-5 rounded-2xl text-sm font-bold focus:border-brand outline-none appearance-none"
                      value={newTournament.map}
                      onChange={(e) => setNewTournament({...newTournament, map: e.target.value as any})}
                    >
                      <option value="BERMUDA">BERMUDA</option>
                      <option value="PURGATORY">PURGATORY</option>
                      <option value="KALAHARI">KALAHARI</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-gray-500 ml-1">পুরস্কার</label>
                    <input 
                      type="number" 
                      className="w-full bg-black border border-white/10 p-4 rounded-2xl text-sm font-bold focus:border-brand outline-none"
                      value={newTournament.prizePool}
                      onChange={(e) => setNewTournament({...newTournament, prizePool: Number(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-gray-500 ml-1">এন্ট্রি</label>
                    <input 
                      type="number" 
                      className="w-full bg-black border border-white/10 p-4 rounded-2xl text-sm font-bold focus:border-brand outline-none"
                      value={newTournament.entryFee}
                      onChange={(e) => setNewTournament({...newTournament, entryFee: Number(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-gray-500 ml-1">প্রতি কিল</label>
                    <input 
                      type="number" 
                      className="w-full bg-black border border-white/10 p-4 rounded-2xl text-sm font-bold focus:border-brand outline-none"
                      value={newTournament.perKill}
                      onChange={(e) => setNewTournament({...newTournament, perKill: Number(e.target.value)})}
                    />
                  </div>
                </div>

                <button 
                  onClick={handleAdd}
                  className="w-full bg-brand text-white py-6 rounded-[2rem] font-black uppercase tracking-widest text-xs shadow-2xl shadow-brand/30 mt-6 active:scale-95 transition-all"
                >
                  টুর্নামেন্ট তৈরি করুন
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminTournaments;
