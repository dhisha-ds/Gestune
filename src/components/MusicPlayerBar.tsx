import React, { useRef, useEffect, useState } from 'react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX, 
  Heart, 
  Repeat, 
  Shuffle, 
  Camera,
  Music2,
  Sparkles
} from 'lucide-react';
import { Song } from '../types';

interface MusicPlayerBarProps {
  currentSong: Song | null;
  isPlaying: boolean;
  onPlayPauseToggle: () => void;
  onNextSong: () => void;
  onPrevSong: () => void;
  onToggleFavorite: (songId: string) => void;
  onOpenCamera: () => void;
  activeGestureToast: string | null;
}

export const MusicPlayerBar: React.FC<MusicPlayerBarProps> = ({
  currentSong,
  isPlaying,
  onPlayPauseToggle,
  onNextSong,
  onPrevSong,
  onToggleFavorite,
  onOpenCamera,
  activeGestureToast
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(180);
  const [volume, setVolume] = useState<number>(0.8);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [isRepeat, setIsRepeat] = useState<boolean>(false);

  // Audio effect handler
  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.play().catch(err => {
        console.warn('Audio play request interrupted:', err);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentSong]);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      if (audioRef.current.duration && !isNaN(audioRef.current.duration)) {
        setDuration(audioRef.current.duration);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (!currentSong) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0B0B0B]/95 backdrop-blur-2xl border-t border-rose-900/40 px-4 py-3 sm:px-6 transition-all">
      
      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src={currentSong.audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onEnded={onNextSong}
        preload="metadata"
      />

      {/* Floating Gesture Trigger Toast Banner */}
      {activeGestureToast && (
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-rose-700 text-white px-4 py-1.5 rounded-full text-xs font-bold border border-rose-500 flex items-center gap-2 z-50">
          <Sparkles className="w-3.5 h-3.5 text-white" />
          <span>{activeGestureToast}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left: Song Info */}
        <div className="flex items-center gap-3.5 min-w-[180px] max-w-[280px]">
          <div className="relative group flex-shrink-0">
            <img 
              src={currentSong.coverUrl} 
              alt={currentSong.title} 
              className={`w-12 h-12 rounded-xl object-cover border border-rose-800/40 transition-all duration-300 ${
                isPlaying ? 'scale-105 border-rose-600' : ''
              }`}
              referrerPolicy="no-referrer"
            />
            {isPlaying && (
              <div className="absolute inset-0 bg-black/40 rounded-xl flex items-center justify-center">
                <div className="flex items-end gap-0.5 h-4">
                  <span className="w-1 bg-rose-500 animate-[bounce_1s_infinite_100ms] rounded-full h-3" />
                  <span className="w-1 bg-rose-500 animate-[bounce_1s_infinite_300ms] rounded-full h-4" />
                  <span className="w-1 bg-rose-500 animate-[bounce_1s_infinite_200ms] rounded-full h-2" />
                </div>
              </div>
            )}
          </div>

          <div className="truncate">
            <h4 className="text-sm font-semibold text-white truncate hover:text-rose-400 transition-colors cursor-pointer">
              {currentSong.title}
            </h4>
            <p className="text-xs text-gray-400 truncate">{currentSong.artist}</p>
          </div>

          <button
            onClick={() => onToggleFavorite(currentSong.id)}
            className={`p-1.5 rounded-full transition-all ${
              currentSong.isFavorite 
                ? 'text-rose-400 bg-rose-950' 
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
            title={currentSong.isFavorite ? 'Remove Favorite' : 'Add to Favorite'}
          >
            <Heart className={`w-4 h-4 ${currentSong.isFavorite ? 'fill-rose-400' : ''}`} />
          </button>
        </div>

        {/* Center: Controls & Timeline */}
        <div className="flex-1 max-w-xl flex flex-col items-center gap-1.5">
          
          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsShuffle(!isShuffle)}
              className={`p-1.5 rounded-lg text-xs transition-colors ${
                isShuffle ? 'text-rose-400 bg-rose-950' : 'text-gray-400 hover:text-white'
              }`}
              title="Shuffle"
            >
              <Shuffle className="w-4 h-4" />
            </button>

            <button
              onClick={onPrevSong}
              className="p-1.5 rounded-full text-gray-300 hover:text-rose-400 hover:bg-rose-950 transition-all"
              title="Previous Track (👈 Left Gesture)"
            >
              <SkipBack className="w-5 h-5" />
            </button>

            <button
              onClick={onPlayPauseToggle}
              className="w-10 h-10 rounded-full bg-rose-700 hover:bg-rose-600 text-white flex items-center justify-center font-bold hover:scale-105 transition-all"
              title={isPlaying ? 'Pause (✊ Fist)' : 'Play (👍 Thumb Up)'}
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 fill-white" />
              ) : (
                <Play className="w-5 h-5 fill-white ml-0.5" />
              )}
            </button>

            <button
              onClick={onNextSong}
              className="p-1.5 rounded-full text-gray-300 hover:text-rose-400 hover:bg-rose-950 transition-all"
              title="Next Track (👉 Right Gesture)"
            >
              <SkipForward className="w-5 h-5" />
            </button>

            <button
              onClick={() => setIsRepeat(!isRepeat)}
              className={`p-1.5 rounded-lg text-xs transition-colors ${
                isRepeat ? 'text-rose-400 bg-rose-950' : 'text-gray-400 hover:text-white'
              }`}
              title="Repeat Track"
            >
              <Repeat className="w-4 h-4" />
            </button>
          </div>

          {/* Time Scrubber */}
          <div className="w-full flex items-center gap-3 text-[11px] text-gray-400">
            <span>{formatTime(currentTime)}</span>
            <div className="flex-1 relative flex items-center">
              <input
                type="range"
                min="0"
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-rose-600 hover:accent-rose-500 focus:outline-none"
              />
            </div>
            <span>{formatTime(duration)}</span>
          </div>

        </div>

        {/* Right: Volume & AI Camera Shortcut */}
        <div className="hidden lg:flex items-center gap-4 min-w-[200px] justify-end">
          
          {/* AI Camera Launcher */}
          <button
            onClick={onOpenCamera}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-950/80 border border-rose-800/50 text-rose-400 hover:bg-rose-800 hover:text-white font-medium text-xs transition-all"
          >
            <Camera className="w-4 h-4" />
            <span>Gesture Control</span>
          </button>

          {/* Volume Control */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="text-gray-400 hover:text-rose-400 transition-colors"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4 text-red-400" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setVolume(parseFloat(e.target.value));
                if (isMuted) setIsMuted(false);
              }}
              className="w-20 h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-rose-600 focus:outline-none"
            />
          </div>

        </div>

      </div>
    </div>
  );
};
