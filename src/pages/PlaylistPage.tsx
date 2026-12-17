import React, { useState } from 'react';
import { 
  Plus, 
  Play, 
  Trash2, 
  Edit3, 
  Clock, 
  Music2, 
  ListMusic, 
  Sparkles, 
  Heart,
  ArrowLeft
} from 'lucide-react';
import { Playlist, Song } from '../types';
import { CreatePlaylistModal } from '../components/CreatePlaylistModal';

interface PlaylistPageProps {
  playlists: Playlist[];
  onCreatePlaylist: (newPlaylist: Omit<Playlist, 'id' | 'songCount' | 'createdDate' | 'songs'>) => void;
  onDeletePlaylist: (id: string) => void;
  onPlaySong: (song: Song) => void;
  currentSong: Song | null;
  isPlaying: boolean;
}

export const PlaylistPage: React.FC<PlaylistPageProps> = ({
  playlists,
  onCreatePlaylist,
  onDeletePlaylist,
  onPlaySong,
  currentSong,
  isPlaying
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
  const [editingPlaylist, setEditingPlaylist] = useState<Playlist | null>(null);

  const handlePlayEntirePlaylist = (playlist: Playlist) => {
    if (playlist.songs.length > 0) {
      onPlaySong(playlist.songs[0]);
    }
  };

  return (
    <div className="space-y-10 pb-12">
      
      {/* Create Modal */}
      <CreatePlaylistModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreatePlaylist={onCreatePlaylist}
      />

      {/* Header & Create Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-rose-900/30">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950/80 text-rose-400 text-xs font-semibold mb-2 border border-rose-800/40">
            <ListMusic className="w-3.5 h-3.5" />
            <span>Gesture Curated Collections</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            My Playlists
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Create and organize playlists optimized for hands-free gesture control
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3.5 rounded-2xl bg-rose-700 hover:bg-rose-600 text-white font-extrabold text-xs sm:text-sm transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Create Playlist</span>
        </button>
      </div>

      {/* Detail View of a Selected Playlist */}
      {selectedPlaylist ? (
        <div className="space-y-6 animate-in fade-in duration-300">
          
          {/* Back Button */}
          <button
            onClick={() => setSelectedPlaylist(null)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-900 border border-white/10 hover:border-rose-700/50 text-gray-300 hover:text-white text-xs font-semibold transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Playlists</span>
          </button>

          {/* Playlist Hero Header */}
          <div className="glass-panel p-6 sm:p-8 rounded-[24px] border border-rose-800/40 flex flex-col md:flex-row items-center gap-6">
            <img 
              src={selectedPlaylist.coverUrl} 
              alt={selectedPlaylist.name} 
              className="w-40 h-40 rounded-2xl object-cover border border-rose-800/40 flex-shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="space-y-3 text-center md:text-left flex-1">
              <span className="text-xs text-rose-400 font-bold uppercase tracking-wider">
                Created {selectedPlaylist.createdDate}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {selectedPlaylist.name}
              </h2>
              <p className="text-xs sm:text-sm text-gray-300">
                {selectedPlaylist.description}
              </p>
              <div className="pt-2 flex items-center gap-4 justify-center md:justify-start">
                <button
                  onClick={() => handlePlayEntirePlaylist(selectedPlaylist)}
                  className="px-6 py-2.5 rounded-xl bg-rose-700 hover:bg-rose-600 text-white font-bold text-xs flex items-center gap-2"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Play Playlist</span>
                </button>
                <span className="text-xs text-gray-400 font-medium">{selectedPlaylist.songs.length} Tracks</span>
              </div>
            </div>
          </div>

          {/* Song Table */}
          <div className="glass-panel rounded-[20px] p-4 sm:p-6 border border-rose-900/30">
            <h3 className="font-bold text-white text-base mb-4">Tracks in Playlist</h3>
            <div className="space-y-2">
              {selectedPlaylist.songs.map((song, idx) => {
                const active = currentSong?.id === song.id && isPlaying;
                return (
                  <div
                    key={song.id}
                    onClick={() => onPlaySong(song)}
                    className={`p-3 rounded-2xl border transition-all flex items-center justify-between gap-4 cursor-pointer hover:bg-rose-950/50 ${
                      active 
                        ? 'bg-rose-950/80 border-rose-600 text-rose-300' 
                        : 'bg-gray-900/40 border-white/5 hover:border-rose-800/40'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xs text-gray-500 font-mono w-4">{idx + 1}</span>
                      <img 
                        src={song.coverUrl} 
                        alt={song.title} 
                        className="w-10 h-10 rounded-xl object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="truncate">
                        <p className="text-xs font-bold text-white truncate">{song.title}</p>
                        <p className="text-[11px] text-gray-400 truncate">{song.artist}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="text-xs text-gray-400 font-mono">{song.duration}</span>
                      <button className="p-2 rounded-xl bg-rose-950 text-rose-400 hover:bg-rose-800 hover:text-white transition-all">
                        <Play className="w-3.5 h-3.5 fill-current" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      ) : (
        /* Playlist Cards Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {playlists.map((playlist) => (
            <div
              key={playlist.id}
              onClick={() => setSelectedPlaylist(playlist)}
              className="glass-card rounded-[20px] p-5 border border-white/10 hover:border-rose-700/60 transition-all duration-300 hover:scale-[1.01] group cursor-pointer flex flex-col justify-between"
            >
              {/* Cover Image */}
              <div className="relative w-full h-48 rounded-2xl overflow-hidden mb-4">
                <img 
                  src={playlist.coverUrl} 
                  alt={playlist.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                {/* Play Button Overlay */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePlayEntirePlaylist(playlist);
                  }}
                  className="absolute bottom-3 right-3 w-12 h-12 rounded-full bg-rose-700 hover:bg-rose-600 text-white flex items-center justify-center font-bold transition-all"
                  title="Play Playlist"
                >
                  <Play className="w-6 h-6 fill-white ml-0.5" />
                </button>

                {/* Song Count Badge */}
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-[10px] font-bold text-rose-400 border border-rose-800/40">
                  {playlist.songs.length} Tracks
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-1 mb-4">
                <h3 className="font-extrabold text-lg text-white group-hover:text-rose-400 transition-colors truncate">
                  {playlist.name}
                </h3>
                <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                  {playlist.description}
                </p>
              </div>

              {/* Footer Actions */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
                <span className="text-[10px] font-mono">Created {playlist.createdDate}</span>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPlaylist(playlist);
                    }}
                    className="p-2 rounded-xl bg-gray-900 hover:bg-rose-950 hover:text-rose-400 transition-all"
                    title="Edit Playlist"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeletePlaylist(playlist.id);
                    }}
                    className="p-2 rounded-xl bg-gray-900 hover:bg-red-950 hover:text-red-400 transition-all text-gray-400"
                    title="Delete Playlist"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
