import React, { useState, useEffect, useRef } from 'react';
import { 
  Camera as CameraIcon, 
  Video, 
  VideoOff, 
  Sparkles, 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Heart,
  CheckCircle2,
  RefreshCw,
  Zap
} from 'lucide-react';
import { Song, GestureType, GestureCommand } from '../types';
import { gestureGuideList } from '../data/mockData';

interface CameraPageProps {
  currentSong: Song | null;
  isPlaying: boolean;
  onPlayPauseToggle: () => void;
  onNextSong: () => void;
  onPrevSong: () => void;
  onToggleFavorite: (songId: string) => void;
  onTriggerGestureAction: (gesture: GestureType, label: string) => void;
}

export const CameraPage: React.FC<CameraPageProps> = ({
  currentSong,
  isPlaying,
  onPlayPauseToggle,
  onNextSong,
  onPrevSong,
  onToggleFavorite,
  onTriggerGestureAction
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [currentGesture, setCurrentGesture] = useState<GestureCommand>(gestureGuideList[0]);
  const [isSimulatingAI, setIsSimulatingAI] = useState<boolean>(true);
  const [handCoordinates, setHandCoordinates] = useState({ x: 50, y: 50 });

  // Start real webcam feed
  useEffect(() => {
    let stream: MediaStream | null = null;

    async function initCamera() {
      try {
        setCameraError(null);
        stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 1280, height: 720, facingMode: 'user' }
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
        setCameraActive(true);
      } catch (err: any) {
        console.warn('Webcam permission or device error:', err);
        setCameraError('Webcam inactive or permission denied. Running in AI Gesture Simulation mode.');
        setCameraActive(false);
      }
    }

    initCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Simulated AI hand tracker animation coordinates
  useEffect(() => {
    if (!isSimulatingAI) return;
    const interval = setInterval(() => {
      setHandCoordinates({
        x: Math.floor(40 + Math.random() * 20),
        y: Math.floor(35 + Math.random() * 30)
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [isSimulatingAI]);

  // Handle Gesture Trigger
  const handleSelectGesture = (item: GestureCommand) => {
    setCurrentGesture(item);
    onTriggerGestureAction(item.gesture, `${item.emoji} ${item.name} → ${item.action}`);
  };

  return (
    <div className="relative min-h-[85vh] flex flex-col justify-between space-y-8 pb-12 overflow-hidden">
      
      {/* Main Grid: Left Camera & Song Controls, Right Gesture Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Webcam Frame + Below Controls */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Webcam Frame */}
          <div className="relative rounded-[20px] overflow-hidden glass-panel border border-rose-800/40 p-2 bg-black/80 group">
            
            <div className="relative w-full h-[320px] sm:h-[420px] rounded-[16px] overflow-hidden bg-gray-950 flex items-center justify-center">
              
              {/* Real Video element */}
              <video
                ref={videoRef}
                playsInline
                muted
                className={`w-full h-full object-cover transform -scale-x-100 transition-opacity duration-300 ${
                  cameraActive ? 'opacity-100' : 'opacity-20'
                }`}
              />

              {/* Simulated Bounding Box AI Hand Tracker Overlay */}
              <div 
                className="absolute w-36 h-36 border-2 border-rose-500 rounded-2xl border-dashed transition-all duration-1000 flex flex-col items-center justify-between p-2 pointer-events-none"
                style={{
                  top: `${handCoordinates.y}%`,
                  left: `${handCoordinates.x}%`,
                  transform: 'translate(-50%, -50%)'
                }}
              >
                <div className="w-full flex items-center justify-between text-[10px] text-rose-400 font-mono bg-black/80 px-1.5 py-0.5 rounded">
                  <span>99.2% ACC</span>
                  <span>{currentGesture.emoji}</span>
                </div>
                <div className="text-3xl">
                  {currentGesture.emoji}
                </div>
                <div className="text-[10px] font-bold text-white bg-rose-700 px-2 py-0.5 rounded-full">
                  {currentGesture.action}
                </div>
              </div>

              {/* Top HUD Stats Overlay */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-rose-800/50 text-rose-400 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  <span>AI Hand Vision Feed</span>
                </div>

                <div className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-xs text-gray-300 font-mono">
                  FPS: 60 • 1080p
                </div>
              </div>

              {/* Fallback Camera Info Message */}
              {!cameraActive && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-black/60 backdrop-blur-sm">
                  <div className="w-16 h-16 rounded-2xl bg-rose-950 text-rose-400 flex items-center justify-center mb-3 border border-rose-800/40">
                    <VideoOff className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-1">Interactive Gesture Simulator Active</h4>
                  <p className="text-xs text-gray-300 max-w-sm mb-4">
                    {cameraError || 'Allow camera permission for live video hand tracking.'}
                  </p>
                  <button
                    onClick={() => {
                      if (videoRef.current?.srcObject) {
                        setCameraActive(true);
                      }
                    }}
                    className="px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-600 text-white font-semibold text-xs flex items-center gap-2"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Retry Camera Connection
                  </button>
                </div>
              )}

            </div>

          </div>

          {/* Below Camera Detected Gesture & Current Song Controls */}
          <div className="glass-panel rounded-[20px] p-6 border border-rose-800/40 space-y-5">
            
            {/* Gesture & Command Display Badge */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-rose-950/40 border border-rose-800/40">
              
              <div className="flex items-center gap-3">
                <div className="text-4xl p-3 bg-black/60 rounded-2xl border border-rose-800/40">
                  {currentGesture.emoji}
                </div>
                <div>
                  <span className="text-xs font-semibold text-rose-400 uppercase tracking-wider">Detected Gesture</span>
                  <h3 className="text-xl font-extrabold text-white">{currentGesture.name}</h3>
                </div>
              </div>

              <div className="text-center sm:text-right">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Executed Command</span>
                <p className="text-lg font-black text-rose-400 flex items-center gap-1.5 justify-center sm:justify-end">
                  <Zap className="w-5 h-5 fill-rose-400" />
                  <span>{currentGesture.action}</span>
                </p>
              </div>

            </div>

            {/* Current Song Details & Controls */}
            {currentSong && (
              <div className="space-y-4 pt-2">
                
                {/* Song Info Row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img 
                      src={currentSong.coverUrl} 
                      alt={currentSong.title} 
                      className="w-12 h-12 rounded-xl object-cover border border-rose-800/40"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-white">{currentSong.title}</h4>
                      <p className="text-xs text-gray-400">{currentSong.artist}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => onToggleFavorite(currentSong.id)}
                    className={`p-2 rounded-xl transition-all ${
                      currentSong.isFavorite 
                        ? 'text-rose-400 bg-rose-950' 
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${currentSong.isFavorite ? 'fill-rose-400' : ''}`} />
                  </button>
                </div>

                {/* Song Controls */}
                <div className="flex items-center justify-center gap-6 pt-2">
                  <button
                    onClick={onPrevSong}
                    className="p-2.5 rounded-2xl bg-gray-900 border border-white/10 hover:border-rose-700/50 text-gray-300 hover:text-rose-400 transition-all"
                    title="Previous (👈 Left)"
                  >
                    <SkipBack className="w-5 h-5" />
                  </button>

                  <button
                    onClick={onPlayPauseToggle}
                    className="w-14 h-14 rounded-2xl bg-rose-700 hover:bg-rose-600 text-white flex items-center justify-center font-bold hover:scale-105 transition-all"
                    title={isPlaying ? 'Pause (✊ Fist)' : 'Play (👍 Thumb Up)'}
                  >
                    {isPlaying ? (
                      <Pause className="w-7 h-7 fill-white" />
                    ) : (
                      <Play className="w-7 h-7 fill-white ml-1" />
                    )}
                  </button>

                  <button
                    onClick={onNextSong}
                    className="p-2.5 rounded-2xl bg-gray-900 border border-white/10 hover:border-rose-700/50 text-gray-300 hover:text-rose-400 transition-all"
                    title="Next (👉 Right)"
                  >
                    <SkipForward className="w-5 h-5" />
                  </button>
                </div>

              </div>
            )}

          </div>

        </div>

        {/* Right Column: Gesture Guide */}
        <div className="lg:col-span-4 space-y-4">
          
          <div className="glass-panel rounded-[20px] p-6 border border-rose-800/40 space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-rose-400" />
                <h3 className="font-extrabold text-white text-lg">Gesture Guide</h3>
              </div>
              <span className="text-[10px] text-rose-400 font-medium px-2 py-0.5 rounded-full bg-rose-950 border border-rose-800/40">
                Click to Test
              </span>
            </div>

            <p className="text-xs text-gray-300">
              Perform these hand gestures in front of the camera or click any card below to test trigger actions:
            </p>

            {/* List of Gestures */}
            <div className="space-y-3">
              {gestureGuideList.map((item) => {
                const isActive = currentGesture.gesture === item.gesture;
                return (
                  <button
                    key={item.gesture}
                    onClick={() => handleSelectGesture(item)}
                    className={`w-full p-3.5 rounded-2xl border text-left transition-all duration-200 flex items-center gap-3.5 group ${
                      isActive 
                        ? 'bg-rose-950/80 border-rose-600' 
                        : 'bg-gray-900/50 border-white/5 hover:border-rose-700/40 hover:bg-gray-800/80'
                    }`}
                  >
                    <div className="text-2xl p-2 rounded-xl bg-black/60 border border-white/10 group-hover:scale-105 transition-transform">
                      {item.emoji}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="font-bold text-xs text-white group-hover:text-rose-400 transition-colors">
                          {item.name}
                        </span>
                        <span className="text-[11px] font-extrabold text-rose-400 bg-rose-950 px-2 py-0.5 rounded-full border border-rose-800/40">
                          {item.action}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-400 truncate">{item.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>

          </div>

        </div>

      </div>

      {/* Bottom Detection Status Badge */}
      <div className="flex items-center justify-center pt-4">
        <div className="px-6 py-2.5 rounded-full bg-rose-950 border border-rose-800/50 flex items-center gap-3 text-xs font-bold text-rose-400">
          <span className="relative flex h-2.5 w-2.5">
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
          </span>
          <span>AI Detection Active</span>
          <CheckCircle2 className="w-4 h-4 text-rose-400" />
        </div>
      </div>

    </div>
  );
};
