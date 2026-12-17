import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MusicPlayerBar } from './components/MusicPlayerBar';
import { LoginPage } from './pages/LoginPage';
import { HomePage } from './pages/HomePage';
import { CameraPage } from './pages/CameraPage';
import { PlaylistPage } from './pages/PlaylistPage';
import { ProfilePage } from './pages/ProfilePage';
import { 
  mockSongs, 
  mockPlaylists, 
  initialUserProfile, 
  mockNotifications 
} from './data/mockData';
import { Song, Playlist, UserProfile, GestureType, NotificationItem } from './types';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<string>('home');
  
  // App Domain State
  const [songs, setSongs] = useState<Song[]>(mockSongs);
  const [playlists, setPlaylists] = useState<Playlist[]>(mockPlaylists);
  const [user, setUser] = useState<UserProfile>(initialUserProfile);
  const [notifications, setNotifications] = useState<NotificationItem[]>(mockNotifications);
  
  // Player State
  const [currentSong, setCurrentSong] = useState<Song | null>(mockSongs[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeGestureToast, setActiveGestureToast] = useState<string | null>(null);

  // Play/Pause handler
  const handlePlayPauseToggle = () => {
    setIsPlaying(!isPlaying);
  };

  const handlePlaySong = (song: Song) => {
    setCurrentSong(song);
    setIsPlaying(true);
  };

  const handleNextSong = () => {
    if (!currentSong) return;
    const currentIndex = songs.findIndex(s => s.id === currentSong.id);
    const nextIndex = (currentIndex + 1) % songs.length;
    setCurrentSong(songs[nextIndex]);
    setIsPlaying(true);
  };

  const handlePrevSong = () => {
    if (!currentSong) return;
    const currentIndex = songs.findIndex(s => s.id === currentSong.id);
    const prevIndex = (currentIndex - 1 + songs.length) % songs.length;
    setCurrentSong(songs[prevIndex]);
    setIsPlaying(true);
  };

  const handleToggleFavorite = (songId: string) => {
    setSongs(prev => prev.map(s => {
      if (s.id === songId) {
        const updated = !s.isFavorite;
        if (updated) {
          triggerToast(`❤️ Added "${s.title}" to Favorites`);
        } else {
          triggerToast(`Removed "${s.title}" from Favorites`);
        }
        return { ...s, isFavorite: updated };
      }
      return s;
    }));

    if (currentSong?.id === songId) {
      setCurrentSong(prev => prev ? { ...prev, isFavorite: !prev.isFavorite } : null);
    }
  };

  // Playlist handlers
  const handleCreatePlaylist = (newPlaylistData: Omit<Playlist, 'id' | 'songCount' | 'createdDate' | 'songs'>) => {
    const newPlaylist: Playlist = {
      ...newPlaylistData,
      id: `p_${Date.now()}`,
      songCount: 3,
      createdDate: new Date().toISOString().split('T')[0],
      songs: [songs[0], songs[1], songs[2]]
    };
    setPlaylists(prev => [newPlaylist, ...prev]);
    triggerToast(`✨ Playlist "${newPlaylist.name}" created!`);
  };

  const handleDeletePlaylist = (id: string) => {
    setPlaylists(prev => prev.filter(p => p.id !== id));
    triggerToast(`Deleted Playlist`);
  };

  const handleMarkNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  // Gesture Command Triggering handler
  const handleTriggerGestureAction = (gesture: GestureType, label: string) => {
    triggerToast(`Gesture Detected: ${label}`);

    switch (gesture) {
      case 'thumb_up':
      case 'open_palm':
        setIsPlaying(true);
        break;
      case 'fist':
        setIsPlaying(false);
        break;
      case 'right':
        handleNextSong();
        break;
      case 'left':
        handlePrevSong();
        break;
      case 'rock':
        if (currentSong) {
          handleToggleFavorite(currentSong.id);
        }
        break;
      case 'peace':
        // Volume boost gesture feedback
        triggerToast(`✌️ Peace Sign: Volume boosted to 100%`);
        break;
      default:
        break;
    }
  };

  const triggerToast = (msg: string) => {
    setActiveGestureToast(msg);
    setTimeout(() => {
      setActiveGestureToast(null);
    }, 3500);
  };

  // If not logged in -> Show Login Page
  if (!isLoggedIn) {
    return (
      <LoginPage 
        onLoginSuccess={() => {
          setIsLoggedIn(true);
          setCurrentPage('home');
        }} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0D0E] text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif] selection:bg-rose-800 selection:text-white relative overflow-x-hidden">
      
      {/* Sticky Navbar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        user={user}
        onLogout={() => setIsLoggedIn(false)}
        notifications={notifications}
        onMarkNotificationRead={handleMarkNotificationRead}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-32">
        {currentPage === 'home' && (
          <HomePage
            user={user}
            songs={songs}
            currentSong={currentSong}
            isPlaying={isPlaying}
            onPlaySong={handlePlaySong}
            onToggleFavorite={handleToggleFavorite}
            onNavigateToCamera={() => setCurrentPage('camera')}
          />
        )}

        {currentPage === 'camera' && (
          <CameraPage
            currentSong={currentSong}
            isPlaying={isPlaying}
            onPlayPauseToggle={handlePlayPauseToggle}
            onNextSong={handleNextSong}
            onPrevSong={handlePrevSong}
            onToggleFavorite={handleToggleFavorite}
            onTriggerGestureAction={handleTriggerGestureAction}
          />
        )}

        {currentPage === 'playlist' && (
          <PlaylistPage
            playlists={playlists}
            onCreatePlaylist={handleCreatePlaylist}
            onDeletePlaylist={handleDeletePlaylist}
            onPlaySong={handlePlaySong}
            currentSong={currentSong}
            isPlaying={isPlaying}
          />
        )}

        {currentPage === 'profile' && (
          <ProfilePage
            user={user}
            onSaveProfile={(updated) => {
              setUser(updated);
              triggerToast(`Profile updated!`);
            }}
            onNavigateToCamera={() => setCurrentPage('camera')}
          />
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Persistent Bottom Music Player */}
      <MusicPlayerBar
        currentSong={currentSong}
        isPlaying={isPlaying}
        onPlayPauseToggle={handlePlayPauseToggle}
        onNextSong={handleNextSong}
        onPrevSong={handlePrevSong}
        onToggleFavorite={handleToggleFavorite}
        onOpenCamera={() => setCurrentPage('camera')}
        activeGestureToast={activeGestureToast}
      />

    </div>
  );
}
