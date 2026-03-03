import React, { useState } from 'react';
import { Bell, Calendar, ChevronRight, Info, Plus, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';

interface NoticeItem {
  id: number;
  title: string;
  content: string;
  date: string;
  type: 'info' | 'warning' | 'success';
}

const INITIAL_NOTICES: NoticeItem[] = [
  {
    id: 1,
    title: 'Welcome to FF Battle Arena!',
    content: 'We are excited to have you here. Join our upcoming tournaments and win big prizes!',
    date: '2026-03-03',
    type: 'info'
  },
  {
    id: 2,
    title: 'New Tournament Rules',
    content: 'Please check the updated rules for the Solo matches. Teaming up will result in an immediate ban.',
    date: '2026-03-02',
    type: 'warning'
  }
];

const Notice = () => {
  const { t } = useLanguage();
  const [notices, setNotices] = useState<NoticeItem[]>(INITIAL_NOTICES);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newNotice, setNewNotice] = useState({ title: '', content: '' });

  const handleAddNotice = (e: React.FormEvent) => {
    e.preventDefault();
    const notice: NoticeItem = {
      id: Date.now(),
      title: newNotice.title,
      content: newNotice.content,
      date: new Date().toISOString().split('T')[0],
      type: 'info'
    };
    setNotices([notice, ...notices]);
    setShowAddModal(false);
    setNewNotice({ title: '', content: '' });
  };

  return (
    <div className="pb-24 px-4">
      <section className="py-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-brand/20 rounded-2xl flex items-center justify-center border border-brand/30">
              <Bell size={24} className="text-brand" />
            </div>
            <div>
              <h2 className="text-2xl font-black uppercase tracking-tighter">Notice Board</h2>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Latest updates from admin</p>
            </div>
          </div>
          
          {/* Admin Simulation Button */}
          <button 
            onClick={() => setShowAddModal(true)}
            className="p-3 bg-surface-light rounded-xl border border-white/5 text-brand hover:bg-brand hover:text-white transition-all active:scale-95"
          >
            <Plus size={20} />
          </button>
        </div>

        <div className="space-y-4">
          {notices.map((notice, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              key={notice.id}
              className="bg-surface-light p-6 rounded-[2rem] border border-white/5 relative overflow-hidden group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-1">
                    <Calendar size={10} /> {notice.date}
                  </span>
                </div>
                <Info size={16} className="text-gray-600" />
              </div>

              <h3 className="text-lg font-black uppercase tracking-tight mb-2 text-white group-hover:text-brand transition-colors">
                {notice.title}
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed font-medium">
                {notice.content}
              </p>
            </motion.div>
          ))}
        </div>

        {notices.length === 0 && (
          <div className="py-20 text-center">
            <div className="bg-surface-light w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/5">
              <Bell size={24} className="text-gray-600" />
            </div>
            <h3 className="text-gray-400 font-bold uppercase text-sm">No notices yet</h3>
            <p className="text-gray-600 text-[10px] mt-1 uppercase">Check back later for updates</p>
          </div>
        )}
      </section>

      {/* Add Notice Modal (Admin Simulation) */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-md flex items-center justify-center p-6"
          >
            <div className="w-full max-w-md">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-black uppercase tracking-tighter">Post New Notice</h2>
                <button onClick={() => setShowAddModal(false)} className="text-gray-500 hover:text-white">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleAddNotice} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5 block">Notice Title</label>
                    <input
                      type="text"
                      value={newNotice.title}
                      onChange={(e) => setNewNotice({...newNotice, title: e.target.value})}
                      className="w-full bg-surface-light border border-white/5 rounded-2xl py-4 px-4 text-sm focus:outline-none focus:border-brand transition-colors"
                      placeholder="Enter notice title"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5 block">Notice Content</label>
                    <textarea
                      value={newNotice.content}
                      onChange={(e) => setNewNotice({...newNotice, content: e.target.value})}
                      className="w-full bg-surface-light border border-white/5 rounded-2xl py-4 px-4 text-sm focus:outline-none focus:border-brand transition-colors min-h-[150px] resize-none"
                      placeholder="Enter notice content..."
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand text-white py-4 rounded-2xl font-black uppercase tracking-widest text-sm shadow-2xl shadow-brand/20 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Check size={18} /> Post Notice
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Notice;
