import React, { useState } from 'react';
import { 
  Music2, 
  Home, 
  ListMusic, 
  User, 
  Camera, 
  Bell, 
  LogOut, 
  Sparkles,
  Check,
  X
} from 'lucide-react';
import { UserProfile, NotificationItem } from '../types';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  user: UserProfile;
  onLogout: () => void;
  notifications: NotificationItem[];
  onMarkNotificationRead: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  setCurrentPage,
  user,
  onLogout,
  notifications,
  onMarkNotificationRead
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'playlist', label: 'Playlist', icon: ListMusic },
    { id: 'camera', label: 'AI Camera', icon: Camera, highlight: true },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-[#0B0B0B]/90 border-b border-rose-900/30 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Navigation Links (Aligned to Left) */}
        <nav className="hidden md:flex items-center gap-1 bg-gray-900/80 p-1.5 rounded-full border border-rose-900/40">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 relative ${
                  isActive 
                    ? 'text-white font-semibold bg-rose-700'
                    : 'text-gray-300 hover:text-white hover:bg-rose-950/40'
                } ${item.highlight && !isActive ? 'border border-rose-600/40 text-rose-400 hover:bg-rose-900/30' : ''}`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.highlight ? 'text-rose-400' : 'text-gray-400'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Mobile Spacer / Nav button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setCurrentPage('home')}
            className="text-xs font-semibold tracking-wider text-rose-500 uppercase"
          >
            Music Navigation
          </button>
        </div>

        {/* Right Actions: Notifications, Profile, Logout */}
        <div className="flex items-center gap-3">
          
          {/* Quick Camera Action */}
          <button
            onClick={() => setCurrentPage('camera')}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-rose-900/30 text-rose-400 border border-rose-700/40 hover:bg-rose-800 hover:text-white transition-all"
            title="Open Camera"
          >
            <Camera className="w-5 h-5" />
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowProfileMenu(false);
              }}
              className="relative p-2.5 rounded-xl bg-gray-900/80 border border-white/10 hover:border-rose-700/50 text-gray-300 hover:text-white transition-all focus:outline-none"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center border border-black">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification List Modal */}
            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 sm:w-96 rounded-2xl bg-[#111827]/95 backdrop-blur-2xl border border-rose-800/40 p-4 z-50">
                <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-rose-400" />
                    <h3 className="font-semibold text-xs uppercase tracking-wider text-white">Notifications</h3>
                  </div>
                  <button 
                    onClick={() => setShowNotifications(false)}
                    className="text-gray-400 hover:text-white p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-gray-400 text-center py-6">No notifications yet</p>
                  ) : (
                    notifications.map((item) => (
                      <div 
                        key={item.id}
                        onClick={() => onMarkNotificationRead(item.id)}
                        className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                          item.read 
                            ? 'bg-gray-900/40 border-white/5 opacity-70' 
                            : 'bg-rose-950/40 border-rose-700/40 hover:border-rose-600'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-xs text-rose-400">{item.title}</span>
                          <span className="text-[10px] text-gray-400">{item.time}</span>
                        </div>
                        <p className="text-xs text-gray-300 line-clamp-2">{item.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowProfileMenu(!showProfileMenu);
                setShowNotifications(false);
              }}
              className="flex items-center gap-2 p-1 rounded-full border border-rose-800/40 hover:border-rose-600 transition-all focus:outline-none"
            >
              <img 
                src={user.avatarUrl} 
                alt={user.name} 
                className="w-9 h-9 rounded-full object-cover border border-rose-600/50"
                referrerPolicy="no-referrer"
              />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-3 w-60 rounded-2xl bg-[#111827]/95 backdrop-blur-2xl border border-rose-800/40 p-3 z-50">
                <div className="p-2 border-b border-white/10 mb-2">
                  <p className="text-sm font-semibold text-white truncate">{user.name}</p>
                  <p className="text-xs text-rose-400 truncate">{user.email}</p>
                </div>
                <div className="space-y-1">
                  <button
                    onClick={() => {
                      setCurrentPage('profile');
                      setShowProfileMenu(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-gray-200 hover:bg-rose-900/30 hover:text-rose-400 transition-all text-left"
                  >
                    <User className="w-4 h-4" />
                    My Profile
                  </button>
                  <button
                    onClick={() => {
                      setCurrentPage('playlist');
                      setShowProfileMenu(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-gray-200 hover:bg-rose-900/30 hover:text-rose-400 transition-all text-left"
                  >
                    <ListMusic className="w-4 h-4" />
                    My Playlists
                  </button>
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      onLogout();
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-red-400 hover:bg-red-500/20 transition-all text-left"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Logout Button */}
          <button
            onClick={onLogout}
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium text-gray-300 hover:text-white bg-gray-900/60 hover:bg-red-950/40 hover:border-red-500/30 border border-white/10 transition-all"
            title="Logout"
          >
            <LogOut className="w-4 h-4 text-red-400" />
            Logout
          </button>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-20 left-4 right-4 z-40 bg-[#111827]/90 backdrop-blur-2xl border border-rose-800/40 rounded-2xl p-2 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                isActive 
                  ? 'text-white bg-rose-700 font-semibold' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
