import React, { useState } from 'react';
import { Settings, Shield, LogOut, ChevronRight, Award, Camera, User as UserIcon, Gamepad2, X, Check, MessageCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';
import { User } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onContactClick: () => void;
  onUpdateUser: (user: User) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onLogout, onContactClick, onUpdateUser }) => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [showEdit, setShowEdit] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [editForm, setEditForm] = useState({
    username: user.username,
    firstName: user.firstName,
    lastName: user.lastName,
    gameId: user.gameId || '',
    avatar: user.avatar
  });

  const menuItems = [
    { icon: Camera, label: 'Profile Edit', color: 'text-brand', onClick: () => setShowEdit(true) },
    { icon: MessageCircle, label: t('contactUs'), color: 'text-green-500', onClick: onContactClick },
    { icon: Settings, label: 'Website Settings', color: 'text-gray-400', onClick: () => {} },
    { icon: LogOut, label: 'Logout', color: 'text-red-500', onClick: onLogout },
  ];

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...user,
      username: editForm.username,
      firstName: editForm.firstName,
      lastName: editForm.lastName,
      gameId: editForm.gameId,
      avatar: editForm.avatar
    });
    setShowEdit(false);
  };

  return (
    <div className="pb-24 px-4">
      <section className="py-8 flex flex-col items-center">
        <div className="relative group">
          <img
            src={user.avatar}
            alt="Profile"
            className="w-24 h-24 rounded-full border-4 border-brand p-1 bg-surface-light"
            referrerPolicy="no-referrer"
          />
          <button 
            onClick={() => setShowEdit(true)}
            className="absolute bottom-0 right-0 bg-brand text-white p-2 rounded-full border-4 border-black hover:scale-110 transition-transform"
          >
            <Camera size={14} />
          </button>
        </div>
        <h2 className="text-xl font-black mt-4 uppercase tracking-tight">{user.username}</h2>
        <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mt-1">
          {user.gameId ? `Game ID: ${user.gameId}` : 'No Game ID Set'}
        </p>
      </section>

      <section className="space-y-2">
        {menuItems.map((item, i) => (
          <button
            key={i}
            onClick={item.onClick}
            className="w-full bg-surface-light p-4 rounded-2xl border border-white/5 flex items-center justify-between group active:scale-[0.98] transition-all"
          >
            <div className="flex items-center gap-4">
              <div className={cn("p-2 rounded-xl bg-black/40", item.color)}>
                <item.icon size={20} />
              </div>
              <span className="text-sm font-bold text-white uppercase tracking-tight">{item.label}</span>
            </div>
            <ChevronRight size={18} className="text-gray-600 group-hover:text-white transition-colors" />
          </button>
        ))}
      </section>

      {/* Profile Edit Modal */}
      <AnimatePresence>
        {showEdit && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-md flex items-center justify-center p-6"
          >
            <div className="w-full max-w-md">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-black uppercase tracking-tighter">Edit Profile</h2>
                <button onClick={() => setShowEdit(false)} className="text-gray-500 hover:text-white">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleUpdateProfile} className="space-y-6">
                <div className="flex flex-col items-center mb-8">
                  <div className="relative">
                    <img
                      src={editForm.avatar}
                      alt="Preview"
                      className="w-24 h-24 rounded-full border-4 border-brand p-1 bg-surface-light"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                      <Camera size={24} className="text-white" />
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-500 font-bold uppercase mt-2">Tap to change photo</p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5 block">First Name</label>
                      <input
                        type="text"
                        value={editForm.firstName}
                        onChange={(e) => setEditForm({...editForm, firstName: e.target.value})}
                        className="w-full bg-surface-light border border-white/5 rounded-2xl py-4 px-4 text-sm focus:outline-none focus:border-brand transition-colors"
                        placeholder="First Name"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5 block">Last Name</label>
                      <input
                        type="text"
                        value={editForm.lastName}
                        onChange={(e) => setEditForm({...editForm, lastName: e.target.value})}
                        className="w-full bg-surface-light border border-white/5 rounded-2xl py-4 px-4 text-sm focus:outline-none focus:border-brand transition-colors"
                        placeholder="Last Name"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5 block">Username</label>
                    <div className="relative">
                      <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                      <input
                        type="text"
                        value={editForm.username}
                        onChange={(e) => setEditForm({...editForm, username: e.target.value})}
                        className="w-full bg-surface-light border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-brand transition-colors"
                        placeholder="Enter username"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5 block">Avatar URL</label>
                    <div className="relative">
                      <Camera className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                      <input
                        type="text"
                        value={editForm.avatar}
                        onChange={(e) => setEditForm({...editForm, avatar: e.target.value})}
                        className="w-full bg-surface-light border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-brand transition-colors"
                        placeholder="Enter image URL"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5 block">Free Fire ID</label>
                    <div className="relative">
                      <Gamepad2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                      <input
                        type="text"
                        value={editForm.gameId}
                        onChange={(e) => setEditForm({...editForm, gameId: e.target.value})}
                        className="w-full bg-surface-light border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-brand transition-colors"
                        placeholder="Enter your Game ID"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand text-white py-4 rounded-2xl font-black uppercase tracking-widest text-sm shadow-2xl shadow-brand/20 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Check size={18} /> Save Changes
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-12 text-center pb-8">
        <p 
          onClick={() => {
            const newCount = clickCount + 1;
            setClickCount(newCount);
            if (newCount >= 5) {
              navigate('/admin/login');
            }
          }}
          className="text-[10px] text-gray-700 uppercase font-black tracking-[0.2em] cursor-default select-none"
        >
          © 2026 <span className="hover:text-gray-600 transition-colors">Terms and Conditions</span>
        </p>
      </div>
    </div>
  );
};

export default Profile;
