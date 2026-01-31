import { Play, ShoppingCart, Clock, Pause } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Track, usePlayerStore, useCartStore } from '../lib/store';

interface TrackCardProps {
  track: Track;
  variant?: 'default' | 'compact' | 'large';
}

export function TrackCard({ track, variant = 'default' }: TrackCardProps) {
  const { playTrack, currentTrack, isPlaying, setIsPlaying } = usePlayerStore();
  const { addItem, items, setIsOpen } = useCartStore();
  
  const isCurrentTrack = currentTrack?.id === track.id;
  const isInCart = items.some(item => item.track.id === track.id);

  const handlePlay = () => {
    if (isCurrentTrack && isPlaying) {
      setIsPlaying(false);
    } else {
      playTrack(track);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isInCart) {
      addItem(track, 'mp3');
      setIsOpen(true);
    }
  };

  if (variant === 'compact') {
    return (
      <div className="group flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 transition-all cursor-pointer">
        <div className="relative w-12 h-12 rounded-md overflow-hidden flex-shrink-0">
          <img src={track.coverUrl} alt={track.title} className="w-full h-full object-cover" />
          <button
            onClick={handlePlay}
            className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            {isCurrentTrack && isPlaying ? (
              <Pause className="w-4 h-4 text-white" />
            ) : (
              <Play className="w-4 h-4 text-white" fill="white" />
            )}
          </button>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{track.title}</p>
          <p className="text-xs text-muted-foreground truncate">{track.artist}</p>
        </div>
        <span className="text-sm font-semibold text-primary">${track.price}</span>
      </div>
    );
  }

  if (variant === 'large') {
    return (
      <div className="group relative rounded-2xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
        <div className="relative aspect-square">
          <img src={track.coverUrl} alt={track.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="absolute top-3 left-3 flex gap-2">
            {track.isNew && <Badge className="bg-primary text-primary-foreground">New</Badge>}
            {track.isTrending && <Badge className="bg-accent text-accent-foreground">Trending</Badge>}
          </div>
          
          <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
            <div className="flex gap-2">
              <button
                onClick={handlePlay}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-primary text-primary-foreground rounded-full font-medium text-sm hover:bg-primary/90 transition-colors"
              >
                {isCurrentTrack && isPlaying ? (
                  <>
                    <Pause className="w-4 h-4" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" fill="currentColor" />
                    Preview
                  </>
                )}
              </button>
              <button
                onClick={handleAddToCart}
                className={`p-2.5 rounded-full transition-colors ${
                  isInCart
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                <ShoppingCart className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="p-4">
          <h3 className="font-outfit font-semibold text-lg truncate">{track.title}</h3>
          <p className="text-sm text-muted-foreground truncate">{track.artist}</p>
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />
              {track.duration}
            </div>
            <span className="text-lg font-bold text-primary">${track.price}</span>
          </div>
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div className="group relative rounded-xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
      <div className="relative aspect-square">
        <img src={track.coverUrl} alt={track.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {(track.isNew || track.isTrending) && (
          <div className="absolute top-2 left-2 flex gap-1">
            {track.isNew && <Badge variant="default" className="bg-primary text-[10px] px-2">New</Badge>}
            {track.isTrending && <Badge className="bg-accent text-accent-foreground text-[10px] px-2">Hot</Badge>}
          </div>
        )}
        
        <button
          onClick={handlePlay}
          className="absolute bottom-2 right-2 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 hover:scale-110"
        >
          {isCurrentTrack && isPlaying ? (
            <Pause className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4" fill="currentColor" />
          )}
        </button>
      </div>
      
      <div className="p-3">
        <h3 className="font-semibold text-sm truncate">{track.title}</h3>
        <p className="text-xs text-muted-foreground truncate">{track.artist}</p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-muted-foreground">{track.duration}</span>
          <div className="flex items-center gap-2">
            <span className="font-bold text-primary">${track.price}</span>
            <button
              onClick={handleAddToCart}
              className={`p-1.5 rounded-md transition-colors ${
                isInCart
                  ? 'bg-accent/20 text-accent'
                  : 'hover:bg-secondary text-muted-foreground hover:text-foreground'
              }`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
