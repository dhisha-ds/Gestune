import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Clock, Sparkles } from 'lucide-react';
import { Song } from '../types';

interface Cylinder3DCarouselProps {
  songs: Song[];
  currentSongId: string | null;
  isPlaying: boolean;
  onPlaySong: (song: Song) => void;
}

export const Cylinder3DCarousel: React.FC<Cylinder3DCarouselProps> = ({
  songs,
  currentSongId,
  isPlaying,
  onPlaySong
}) => {
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef(0);
  const startAngleRef = useRef(0);

  const cardCount = songs.length;
  // Calculate radius based on cylinder spacing
  const radius = Math.max(280, cardCount * 55); 
  const angleStep = 360 / cardCount;

  // Auto rotation
  useEffect(() => {
    if (isHovered || isDragging) return;
    const interval = setInterval(() => {
      setRotationAngle((prev) => prev - 0.4);
    }, 30);
    return () => clearInterval(interval);
  }, [isHovered, isDragging]);

  // Mouse Drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startXRef.current = e.clientX;
    startAngleRef.current = rotationAngle;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startXRef.current;
    setRotationAngle(startAngleRef.current + deltaX * 0.4);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch Handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    startXRef.current = e.touches[0].clientX;
    startAngleRef.current = rotationAngle;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const deltaX = e.touches[0].clientX - startXRef.current;
    setRotationAngle(startAngleRef.current + deltaX * 0.4);
  };

  return (
    <div className="w-full py-10 relative overflow-hidden select-none">
      
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950/80 border border-rose-800/40 text-rose-400 text-xs font-medium mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive 3D Cylinder Carousel</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
          Recently Played
        </h3>
        <p className="text-xs sm:text-sm text-gray-400 mt-1">
          Drag horizontally or hover to explore tracks in 3D spatial space
        </p>
      </div>

      {/* 3D Carousel Stage */}
      <div 
        className="relative h-[380px] w-full flex items-center justify-center perspective-1000 cursor-grab active:cursor-grabbing"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setIsDragging(false);
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
      >
        <div 
          className="relative w-64 h-80 preserve-3d transition-transform duration-75 ease-out"
          style={{
            transform: `rotateY(${rotationAngle}deg)`
          }}
        >
          {songs.map((song, index) => {
            const cardAngle = index * angleStep;
            const active = currentSongId === song.id && isPlaying;

            return (
              <div
                key={song.id}
                className="absolute inset-0 preserve-3d transition-transform duration-300"
                style={{
                  transform: `rotateY(${cardAngle}deg) translateZ(${radius}px)`
                }}
              >
                <div className={`w-full h-full rounded-[24px] p-4 glass-panel border transition-all duration-300 hover:scale-105 hover:border-rose-600 group flex flex-col justify-between ${
                  active 
                    ? 'border-rose-600 bg-gray-900/90' 
                    : 'border-white/10 bg-gray-950/80'
                }`}>
                  
                  {/* Album Artwork */}
                  <div className="relative w-full h-44 rounded-2xl overflow-hidden mb-3">
                    <img 
                      src={song.coverUrl} 
                      alt={song.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    
                    {/* Play Button Overlay */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onPlaySong(song);
                      }}
                      className={`absolute inset-0 m-auto w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${
                        active 
                          ? 'bg-rose-600 text-white scale-100 opacity-100' 
                          : 'bg-rose-700 text-white opacity-0 group-hover:opacity-100 group-hover:scale-100 scale-90 hover:bg-rose-600'
                      }`}
                    >
                      {active ? (
                        <Pause className="w-6 h-6 fill-white" />
                      ) : (
                        <Play className="w-6 h-6 fill-white ml-0.5" />
                      )}
                    </button>

                    {/* Duration Badge */}
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/80 backdrop-blur-md text-[10px] text-gray-300 flex items-center gap-1 border border-white/10">
                      <Clock className="w-3 h-3 text-rose-400" />
                      {song.duration}
                    </span>
                  </div>

                  {/* Details */}
                  <div>
                    <h4 className="font-bold text-sm text-white truncate group-hover:text-rose-400 transition-colors">
                      {song.title}
                    </h4>
                    <p className="text-xs text-gray-400 truncate mt-0.5">{song.artist}</p>
                  </div>

                  {/* Play Action Footer */}
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs mt-2">
                    <span className="text-[10px] text-rose-500 font-medium">{song.genre}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onPlaySong(song);
                      }}
                      className="text-xs font-semibold text-rose-400 hover:text-rose-300 flex items-center gap-1"
                    >
                      {active ? 'Playing' : 'Play Now'}
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
