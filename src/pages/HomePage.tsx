import React from 'react';
import { 
  Camera, 
  Sparkles, 
  Play, 
  Pause, 
  Heart, 
  Music2, 
  ListMusic, 
  Award, 
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { Song, UserProfile } from '../types';
import { Cylinder3DCarousel } from '../components/Cylinder3DCarousel';

interface HomePageProps {
  user: UserProfile;
  songs: Song[];
  currentSong: Song | null;
  isPlaying: boolean;
  onPlaySong: (song: Song) => void;
  onToggleFavorite: (songId: string) => void;
  onNavigateToCamera: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  user,
  songs,
  currentSong,
  isPlaying,
  onPlaySong,
  onToggleFavorite,
  onNavigateToCamera
}) => {
  return (
    <div className="space-y-16 pb-12">
      
      {/* Hero Section */}
      <section className="relative pt-4">
        
        {/* Headings */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950/60 border border-rose-800/40 text-rose-400 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Spatial Vision Mode Active</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight my-2">
            Welcome Back, <span className="text-rose-500">{user.name.split(' ')[0]}</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-300 mt-2 font-normal">
            Play music without touching your device.
          </p>
        </div>

        {/* Large Feature Card (Main Attraction) */}
        <div className="relative rounded-[24px] overflow-hidden glass-panel border border-rose-800/40 p-6 sm:p-10 group hover:border-rose-700/60 transition-all duration-300">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-rose-950/80 text-rose-400 text-xs font-bold uppercase tracking-widest border border-rose-800/50">
                <Camera className="w-4 h-4" />
                Featured AI Mode
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Gesture Music Control
              </h2>

              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Use AI hand gesture recognition to play, pause, skip and control songs seamlessly in real-time. Experience spatial audio interactions inspired by Vision OS.
              </p>

              {/* Action Button */}
              <div className="pt-2">
                <button
                  onClick={onNavigateToCamera}
                  className="px-8 py-4 rounded-2xl bg-rose-700 hover:bg-rose-600 text-white font-bold text-sm sm:text-base hover:scale-[1.02] active:scale-98 transition-all duration-200 flex items-center gap-3"
                >
                  <Camera className="w-5 h-5" />
                  <span>Open Camera</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Right Column Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-rose-800/40 group-hover:scale-[1.01] transition-transform duration-300">
                <img 
                  src="/src/assets/images/webcam_gesture_hero_1785826962722.jpg" 
                  alt="Gesture Music Control Illustration" 
                  className="w-full h-64 sm:h-72 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Floating Gesture Badge Overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md p-3 rounded-xl border border-rose-800/40 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-rose-400 font-semibold">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <span>Real-time Neural Hand Tracker</span>
                  </div>
                  <span className="text-[11px] text-gray-300 font-mono">6 Gestures</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </section>

      {/* Recently Played Section (3D Cylinder Carousel) */}
      <section>
        <Cylinder3DCarousel 
          songs={songs}
          currentSongId={currentSong?.id || null}
          isPlaying={isPlaying}
          onPlaySong={onPlaySong}
        />
      </section>

      {/* Quick Stats (Three Glass Cards) */}
      <section className="space-y-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-rose-500" />
          <span>Quick Stats</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          
          {/* Card 1: Songs Played */}
          <div className="glass-panel p-6 rounded-[20px] border border-rose-900/30 hover:border-rose-700/40 transition-all group">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Songs Played</span>
              <div className="p-3 bg-rose-950 text-rose-400 rounded-xl group-hover:scale-105 transition-transform">
                <Music2 className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-white tracking-tight">{user.totalSongsPlayed}</p>
            <p className="text-xs text-rose-500 mt-2 font-medium flex items-center gap-1">
              <span>+18% from last week</span>
            </p>
          </div>

          {/* Card 2: Playlists */}
          <div className="glass-panel p-6 rounded-[20px] border border-rose-900/30 hover:border-rose-700/40 transition-all group">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Playlists</span>
              <div className="p-3 bg-rose-950 text-rose-400 rounded-xl group-hover:scale-105 transition-transform">
                <ListMusic className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-white tracking-tight">12 Custom</p>
            <p className="text-xs text-rose-500 mt-2 font-medium">Gesture auto-curated</p>
          </div>

          {/* Card 3: Favorite Artist */}
          <div className="glass-panel p-6 rounded-[20px] border border-rose-900/30 hover:border-rose-700/40 transition-all group">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Favorite Artist</span>
              <div className="p-3 bg-rose-950 text-rose-400 rounded-xl group-hover:scale-105 transition-transform">
                <Award className="w-5 h-5" />
              </div>
            </div>
            <p className="text-2xl font-extrabold text-white tracking-tight truncate">Cyber Pulse</p>
            <p className="text-xs text-rose-500 mt-2 font-medium">324 Plays this month</p>
          </div>

        </div>
      </section>

      {/* Recommended Songs */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold text-white">Recommended Songs</h3>
            <p className="text-xs text-gray-400 mt-0.5">Handpicked for your listening style</p>
          </div>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {songs.map((song) => {
            const active = currentSong?.id === song.id && isPlaying;
            return (
              <div
                key={song.id}
                className={`glass-card rounded-[20px] p-4 border transition-all duration-300 hover:scale-[1.01] flex items-center gap-4 group ${
                  active 
                    ? 'border-rose-600 bg-gray-900/90' 
                    : 'border-white/10 hover:border-rose-700/40'
                }`}
              >
                {/* Cover & Play Overlay */}
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0">
                  <img 
                    src={song.coverUrl} 
                    alt={song.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <button
                    onClick={() => onPlaySong(song)}
                    className={`absolute inset-0 m-auto w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      active
                        ? 'bg-rose-600 text-white opacity-100'
                        : 'bg-rose-700 text-white opacity-0 group-hover:opacity-100 hover:scale-105'
                    }`}
                  >
                    {active ? (
                      <Pause className="w-5 h-5 fill-white" />
                    ) : (
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    )}
                  </button>
                </div>

                {/* Song Meta */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-sm text-white truncate group-hover:text-rose-400 transition-colors">
                    {song.title}
                  </h4>
                  <p className="text-xs text-gray-400 truncate mt-0.5">{song.artist}</p>
                  <span className="text-[10px] text-rose-500 font-medium">{song.genre}</span>
                </div>

                {/* Favorite Toggle */}
                <button
                  onClick={() => onToggleFavorite(song.id)}
                  className={`p-2 rounded-xl transition-all ${
                    song.isFavorite 
                      ? 'text-rose-400 bg-rose-950' 
                      : 'text-gray-500 hover:text-white'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${song.isFavorite ? 'fill-rose-400' : ''}`} />
                </button>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
