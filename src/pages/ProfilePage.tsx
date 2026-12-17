import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Music2, 
  Award, 
  Calendar, 
  Edit3, 
  Sparkles, 
  ShieldCheck, 
  Camera,
  Activity
} from 'lucide-react';
import { UserProfile } from '../types';
import { EditProfileModal } from '../components/EditProfileModal';

interface ProfilePageProps {
  user: UserProfile;
  onSaveProfile: (updated: UserProfile) => void;
  onNavigateToCamera: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  user,
  onSaveProfile,
  onNavigateToCamera
}) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      
      {/* Edit Profile Modal */}
      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        user={user}
        onSaveProfile={onSaveProfile}
      />

      {/* Main Dark Premium Card */}
      <div className="glass-panel rounded-[24px] p-8 sm:p-12 border border-rose-800/40 relative overflow-hidden">
        
        <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
          
          {/* Avatar with ring */}
          <div className="relative group">
            <div className="w-32 h-32 rounded-full p-1 bg-rose-700 shadow-[0_0_20px_rgba(225,29,72,0.4)]">
              <img 
                src={user.avatarUrl} 
                alt={user.name} 
                className="w-full h-full rounded-full object-cover border-2 border-black"
                referrerPolicy="no-referrer"
              />
            </div>
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="absolute bottom-1 right-1 p-2 rounded-full bg-rose-700 text-white hover:scale-105 transition-transform"
              title="Change Photo"
            >
              <Edit3 className="w-4 h-4" />
            </button>
          </div>

          {/* User Details */}
          <div className="space-y-3 text-center md:text-left flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950 text-rose-400 text-xs font-bold uppercase tracking-widest border border-rose-800/40">
              <Sparkles className="w-3.5 h-3.5" />
              Gestune Vision Member
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {user.name}
            </h1>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs text-gray-300">
              <span className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-rose-400" />
                {user.email}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-rose-400" />
                Member since {user.memberSince}
              </span>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setIsEditModalOpen(true)}
                className="px-6 py-2.5 rounded-2xl bg-rose-700 hover:bg-rose-600 text-white font-extrabold text-xs transition-all flex items-center gap-2 justify-center md:justify-start shadow-[0_0_15px_rgba(225,29,72,0.3)]"
              >
                <Edit3 className="w-4 h-4" />
                <span>Edit Profile</span>
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Stats & Preferences Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        
        {/* Card 1: Total Songs Played */}
        <div className="glass-card rounded-[20px] p-6 border border-rose-900/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Listening History</span>
            <div className="p-3 bg-rose-950 text-rose-400 rounded-xl border border-rose-800/40">
              <Music2 className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-white tracking-tight">{user.totalSongsPlayed}</p>
          <p className="text-xs text-rose-400 font-medium">Tracks played hands-free via AI gestures</p>
        </div>

        {/* Card 2: Favorite Genre */}
        <div className="glass-card rounded-[20px] p-6 border border-rose-900/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Favorite Genre</span>
            <div className="p-3 bg-rose-950 text-rose-400 rounded-xl border border-rose-800/40">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-white tracking-tight">{user.favoriteGenre}</p>
          <p className="text-xs text-rose-400 font-medium">84% AI gesture matching rate</p>
        </div>

      </div>

      {/* Camera Gesture Shortcut Banner */}
      <div className="glass-panel rounded-[20px] p-6 border border-rose-800/40 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="p-4 bg-rose-950 text-rose-400 rounded-2xl border border-rose-800/40">
            <Camera className="w-7 h-7" />
          </div>
          <div>
            <h4 className="font-bold text-white text-base">Ready for Gesture Control?</h4>
            <p className="text-xs text-gray-300">Open your camera to start controlling songs with hand movements.</p>
          </div>
        </div>

        <button
          onClick={onNavigateToCamera}
          className="px-6 py-3 rounded-2xl bg-rose-700 hover:bg-rose-600 text-white font-extrabold text-xs transition-all whitespace-nowrap shadow-[0_0_15px_rgba(225,29,72,0.3)]"
        >
          Open AI Camera
        </button>
      </div>

    </div>
  );
};
