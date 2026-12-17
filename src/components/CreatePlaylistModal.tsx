import React, { useState } from 'react';
import { X, Upload, ListMusic, Sparkles, Image as ImageIcon } from 'lucide-react';
import { Playlist } from '../types';

interface CreatePlaylistModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreatePlaylist: (newPlaylist: Omit<Playlist, 'id' | 'songCount' | 'createdDate' | 'songs'>) => void;
}

const coverPresets = [
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=500&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=80'
];

export const CreatePlaylistModal: React.FC<CreatePlaylistModalProps> = ({
  isOpen,
  onClose,
  onCreatePlaylist
}) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCover, setSelectedCover] = useState(coverPresets[0]);
  const [customCoverUrl, setCustomCoverUrl] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onCreatePlaylist({
      name: name.trim(),
      description: description.trim() || 'Custom AI Gesture Playlist',
      coverUrl: customCoverUrl.trim() || selectedCover
    });

    setName('');
    setDescription('');
    setCustomCoverUrl('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#111827] border border-rose-800/40 rounded-3xl p-6 sm:p-8 max-w-lg w-full relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-rose-700 flex items-center justify-center text-white font-bold shadow-[0_0_15px_rgba(225,29,72,0.4)]">
            <ListMusic className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Create New Playlist</h3>
            <p className="text-xs text-rose-400">Organize tracks for hands-free listening</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Name Field */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
              Playlist Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. 🔥 Energetic Workout Beats"
              className="w-full px-4 py-3 rounded-2xl bg-gray-900 border border-white/10 focus:border-rose-600 focus:ring-1 focus:ring-rose-600 text-white placeholder-gray-500 text-sm outline-none transition-all"
            />
          </div>

          {/* Description Field */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
              Description
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your vibe, mood, or gesture setup..."
              className="w-full px-4 py-3 rounded-2xl bg-gray-900 border border-white/10 focus:border-rose-600 focus:ring-1 focus:ring-rose-600 text-white placeholder-gray-500 text-sm outline-none transition-all resize-none"
            />
          </div>

          {/* Cover Image Selector */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <ImageIcon className="w-3.5 h-3.5 text-rose-400" />
              Cover Image Selection
            </label>
            
            {/* Presets */}
            <div className="grid grid-cols-5 gap-2 mb-3">
              {coverPresets.map((url, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setSelectedCover(url);
                    setCustomCoverUrl('');
                  }}
                  className={`relative rounded-xl overflow-hidden h-14 border-2 transition-all ${
                    selectedCover === url && !customCoverUrl
                      ? 'border-rose-500 scale-105'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={url} alt={`Preset ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>

            {/* Custom URL Input */}
            <input
              type="url"
              value={customCoverUrl}
              onChange={(e) => setCustomCoverUrl(e.target.value)}
              placeholder="Or paste custom Image URL..."
              className="w-full px-4 py-2.5 rounded-xl bg-gray-900 border border-white/10 focus:border-rose-600 text-white placeholder-gray-500 text-xs outline-none"
            />
          </div>

          {/* Actions */}
          <div className="pt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-2xl border border-white/10 hover:bg-gray-800 text-gray-300 font-semibold text-sm transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 rounded-2xl bg-rose-700 hover:bg-rose-600 text-white font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(225,29,72,0.3)]"
            >
              <Sparkles className="w-4 h-4" />
              Create Playlist
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
