import { useState, useRef, useEffect } from 'react';
import { Play, Pause, ShoppingCart, Music, Clock, Key } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Beat } from '../lib/store';

interface BeatCardProps {
  beat: Beat;
}

// Waveform visualization component
function Waveform({ isPlaying, progress }: { isPlaying: boolean; progress: number }) {
  const bars = 24;
  
  return (
    <div className="flex items-center gap-[2px] h-8 w-full">
      {Array.from({ length: bars }).map((_, i) => {
        const barProgress = (i / bars) * 100;
        const isActive = barProgress <= progress;
        // Generate pseudo-random heights for visual interest
        const heightPercent = 30 + Math.sin(i * 0.8) * 25 + Math.cos(i * 1.3) * 20;
        
        return (
          <div
            key={i}
            className="flex-1 relative flex items-center justify-center"
            style={{ height: '100%' }}
          >
            <div
              className={`w-full rounded-sm transition-all duration-150 ${
                isActive 
                  ? 'bg-cyan-400' 
                  : 'bg-white/20'
              } ${isPlaying && isActive ? 'animate-pulse' : ''}`}
              style={{ 
                height: `${heightPercent}%`,
                animationDelay: `${i * 50}ms`,
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

// Inline audio player component
function InlinePlayer({ beatId, isExpanded }: { beatId: string; isExpanded: boolean }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const duration = 18; // 18 second preview
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isExpanded) {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime(0);
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
  }, [isExpanded]);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.1;
        });
      }, 100);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying]);

  useEffect(() => {
    setProgress((currentTime / duration) * 100);
  }, [currentTime]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPlaying(!isPlaying);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newProgress = (clickX / rect.width) * 100;
    setProgress(newProgress);
    setCurrentTime((newProgress / 100) * duration);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isExpanded) return null;

  return (
    <div className="px-4 pb-3 pt-1 border-t border-border/50 bg-black/20 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        {/* Play/Pause button */}
        <button
          onClick={togglePlay}
          className="w-9 h-9 rounded-full bg-cyan-500 text-black flex items-center justify-center flex-shrink-0 hover:bg-cyan-400 transition-all hover:scale-105 shadow-lg shadow-cyan-500/20"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4" fill="currentColor" />
          ) : (
            <Play className="w-4 h-4 ml-0.5" fill="currentColor" />
          )}
        </button>

        {/* Waveform and progress */}
        <div className="flex-1 flex flex-col gap-1">
          <div 
            className="relative cursor-pointer"
            onClick={handleProgressClick}
          >
            <Waveform isPlaying={isPlaying} progress={progress} />
            {/* Progress overlay line */}
            <div 
              className="absolute top-0 bottom-0 w-0.5 bg-cyan-400 shadow-lg shadow-cyan-400/50"
              style={{ left: `${progress}%` }}
            />
          </div>
          
          {/* Time display */}
          <div className="flex justify-between text-[10px] text-muted-foreground font-mono">
            <span className="text-cyan-400">{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>
      
      {/* Preview label */}
      <p className="text-[10px] text-center text-muted-foreground mt-1 uppercase tracking-wider">
        Preview • 18 sec
      </p>
    </div>
  );
}

export function BeatCard({ beat }: BeatCardProps) {
  const [selectedLicense, setSelectedLicense] = useState<'basic' | 'premium' | 'exclusive'>('basic');
  const [showPlayer, setShowPlayer] = useState(false);

  const licenseLabels = {
    basic: 'Basic',
    premium: 'Premium',
    exclusive: 'Exclusive',
  };

  const licenseDescriptions = {
    basic: 'MP3 Lease • 5K streams',
    premium: 'WAV + Stems • Unlimited',
    exclusive: 'Full ownership • Trackouts',
  };

  const togglePlayer = () => {
    setShowPlayer(!showPlayer);
  };

  return (
    <div className="group relative rounded-2xl bg-card border border-border overflow-hidden hover:border-cyan-500/50 transition-all duration-300">
      {/* Glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      {/* Cover Art */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={beat.coverUrl}
          alt={beat.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {beat.isNew && (
            <Badge className="bg-cyan-500 text-black font-semibold text-[10px]">NEW</Badge>
          )}
          {beat.isFeatured && (
            <Badge className="bg-purple-500 text-white font-semibold text-[10px]">FEATURED</Badge>
          )}
        </div>

        {/* Play Button - triggers inline player */}
        <button
          onClick={togglePlayer}
          className={`absolute bottom-4 right-4 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 ${
            showPlayer 
              ? 'bg-cyan-400 text-black shadow-cyan-400/30' 
              : 'bg-cyan-500 text-black shadow-cyan-500/30 opacity-0 group-hover:opacity-100'
          }`}
        >
          {showPlayer ? (
            <Pause className="w-5 h-5" fill="currentColor" />
          ) : (
            <Play className="w-5 h-5 ml-0.5" fill="currentColor" />
          )}
        </button>

        {/* BPM & Key overlay */}
        <div className="absolute bottom-4 left-4 flex items-center gap-3 text-white/90 text-xs font-medium">
          <span className="flex items-center gap-1 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-md">
            <Clock className="w-3 h-3" />
            {beat.bpm} BPM
          </span>
          <span className="flex items-center gap-1 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-md">
            <Key className="w-3 h-3" />
            {beat.key}
          </span>
        </div>
      </div>

      {/* Inline Audio Player */}
      <InlinePlayer beatId={beat.id} isExpanded={showPlayer} />

      {/* Content */}
      <div className="relative p-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-outfit font-semibold text-lg leading-tight">{beat.name}</h3>
            <p className="text-sm text-muted-foreground">{beat.producer}</p>
          </div>
          <Badge variant="secondary" className="text-[10px] flex items-center gap-1">
            <Music className="w-3 h-3" />
            {beat.genre}
          </Badge>
        </div>

        {/* License Selector */}
        <div className="flex gap-1 mb-3">
          {(['basic', 'premium', 'exclusive'] as const).map((license) => (
            <button
              key={license}
              onClick={() => setSelectedLicense(license)}
              className={`flex-1 py-1.5 text-[10px] font-semibold uppercase tracking-wider rounded-lg transition-all ${
                selectedLicense === license
                  ? 'bg-cyan-500 text-black'
                  : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
              }`}
            >
              {licenseLabels[license]}
            </button>
          ))}
        </div>

        {/* License Description */}
        <p className="text-[11px] text-muted-foreground mb-4">
          {licenseDescriptions[selectedLicense]}
        </p>

        {/* Price & Buy */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-outfit font-bold text-cyan-400">
              ${beat.pricing[selectedLicense]}
            </span>
          </div>
          <Button size="sm" className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold">
            <ShoppingCart className="w-4 h-4 mr-1" />
            Buy
          </Button>
        </div>
      </div>
    </div>
  );
}
