import { X, Play, Pause, ShoppingCart, Volume2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { usePlayerStore, useCartStore } from '../lib/store';

export function MusicPlayer() {
  const { currentTrack, isPlaying, isPlayerOpen, setIsPlaying, setIsPlayerOpen } = usePlayerStore();
  const { addItem, items, setIsOpen } = useCartStore();
  const [progress, setProgress] = useState(0);
  const [format, setFormat] = useState<'mp3' | 'mp4'>('mp3');
  
  const isInCart = currentTrack ? items.some(item => item.track.id === currentTrack.id) : false;

  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 0.5;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying, setIsPlaying]);

  useEffect(() => {
    if (!isPlayerOpen) {
      setProgress(0);
    }
  }, [isPlayerOpen]);

  if (!currentTrack || !isPlayerOpen) return null;

  const handleAddToCart = () => {
    if (!isInCart) {
      addItem(currentTrack, format);
      setIsOpen(true);
    }
  };

  // Generate waveform bars
  const waveformBars = Array.from({ length: 60 }, (_, i) => ({
    height: Math.random() * 60 + 20,
    delay: i * 0.02,
  }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl bg-card rounded-3xl overflow-hidden border border-border shadow-2xl animate-in zoom-in-95 duration-300">
        <button
          onClick={() => setIsPlayerOpen(false)}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 hover:bg-black/70 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col md:flex-row">
          {/* Album Art */}
          <div className="relative w-full md:w-80 aspect-square flex-shrink-0">
            <img
              src={currentTrack.coverUrl}
              alt={currentTrack.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/50 hidden md:block" />
          </div>

          {/* Player Controls */}
          <div className="flex-1 p-6 flex flex-col">
            <div className="mb-6">
              <span className="text-xs uppercase tracking-wider text-primary font-medium">Now Playing</span>
              <h2 className="font-outfit text-2xl font-bold mt-1">{currentTrack.title}</h2>
              <p className="text-muted-foreground">{currentTrack.artist}</p>
              <p className="text-sm text-muted-foreground/60 mt-1">{currentTrack.album}</p>
            </div>

            {/* Waveform Visualization */}
            <div className="relative h-24 flex items-end gap-0.5 mb-4 overflow-hidden rounded-lg bg-secondary/30 px-2">
              {waveformBars.map((bar, i) => {
                const isActive = (i / waveformBars.length) * 100 <= progress;
                return (
                  <div
                    key={i}
                    className="flex-1 rounded-full transition-all duration-150"
                    style={{
                      height: isPlaying ? `${bar.height}%` : '20%',
                      backgroundColor: isActive ? 'var(--primary)' : 'var(--muted)',
                      animation: isPlaying ? `waveform 0.8s ease-in-out infinite` : 'none',
                      animationDelay: `${bar.delay}s`,
                    }}
                  />
                );
              })}
            </div>

            {/* Progress bar */}
            <div className="mb-4">
              <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>{Math.floor(progress / 100 * 20)}s</span>
                <span>20s preview</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <button className="p-2 text-muted-foreground hover:text-foreground transition-colors">
                <Volume2 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:scale-105 transition-transform animate-pulse-glow"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6" />
                ) : (
                  <Play className="w-6 h-6 ml-1" fill="currentColor" />
                )}
              </button>
              <div className="w-10" />
            </div>

            {/* Purchase Section */}
            <div className="border-t border-border pt-4 mt-auto">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-sm text-muted-foreground">Format:</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setFormat('mp3')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      format === 'mp3'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-foreground hover:bg-secondary/80'
                    }`}
                  >
                    MP3
                  </button>
                  <button
                    onClick={() => setFormat('mp4')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      format === 'mp4'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-foreground hover:bg-secondary/80'
                    }`}
                  >
                    MP4
                  </button>
                </div>
              </div>

              <Button
                onClick={handleAddToCart}
                className={`w-full py-6 text-lg font-semibold ${
                  isInCart ? 'bg-accent hover:bg-accent/90' : ''
                }`}
                size="lg"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                {isInCart ? 'In Cart' : `Buy for $${currentTrack.price}`}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
