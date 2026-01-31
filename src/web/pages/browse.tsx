import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Grid3X3, List, ChevronDown, Music, Sliders } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '../components/Navbar';
import { TrackCard } from '../components/TrackCard';
import { BeatCard } from '../components/BeatCard';
import { MusicPlayer } from '../components/MusicPlayer';
import { CartSidebar } from '../components/CartSidebar';
import { mockTracks, mockBeats, genres } from '../lib/store';

type SortOption = 'newest' | 'price-low' | 'price-high' | 'popular';
type ViewMode = 'grid' | 'list';
type ContentType = 'tracks' | 'beats';

function Browse() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [contentType, setContentType] = useState<ContentType>('tracks');

  const filteredTracks = useMemo(() => {
    let result = [...mockTracks];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        track =>
          track.title.toLowerCase().includes(query) ||
          track.artist.toLowerCase().includes(query) ||
          track.album.toLowerCase().includes(query)
      );
    }

    // Genre filter
    if (selectedGenre) {
      result = result.filter(track => track.genre === selectedGenre);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
        result.sort((a, b) => (b.isTrending ? 1 : 0) - (a.isTrending ? 1 : 0));
        break;
      case 'newest':
      default:
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return result;
  }, [searchQuery, selectedGenre, sortBy]);

  const filteredBeats = useMemo(() => {
    let result = [...mockBeats];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        beat =>
          beat.name.toLowerCase().includes(query) ||
          beat.producer.toLowerCase().includes(query) ||
          beat.genre.toLowerCase().includes(query)
      );
    }

    // Genre filter
    if (selectedGenre) {
      result = result.filter(beat => beat.genre === selectedGenre);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.pricing.basic - b.pricing.basic);
        break;
      case 'price-high':
        result.sort((a, b) => b.pricing.basic - a.pricing.basic);
        break;
      case 'popular':
        result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        break;
      case 'newest':
      default:
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return result;
  }, [searchQuery, selectedGenre, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <MusicPlayer />
      <CartSidebar />

      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-outfit text-4xl sm:text-5xl font-bold mb-2">
              Browse {contentType === 'tracks' ? 'Music' : 'Beats'}
            </h1>
            <p className="text-muted-foreground">
              {contentType === 'tracks' 
                ? 'Discover and download your next favorite tracks'
                : 'Premium instrumentals with flexible licensing options'}
            </p>
          </div>

          {/* Content Type Toggle */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setContentType('tracks')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${
                contentType === 'tracks'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
              }`}
            >
              <Music className="w-4 h-4" />
              Full Tracks
            </button>
            <button
              onClick={() => setContentType('beats')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${
                contentType === 'beats'
                  ? 'bg-cyan-500 text-black'
                  : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
              }`}
            >
              <Sliders className="w-4 h-4" />
              Beats / Instrumentals
            </button>
          </div>

          {/* Search & Filters Bar */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search tracks, artists, albums..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              />
            </div>

            {/* Filter Toggle (Mobile) */}
            <Button
              variant="outline"
              className="sm:hidden"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
              {selectedGenre && <Badge className="ml-2 bg-primary/20 text-primary">1</Badge>}
            </Button>

            {/* Sort Dropdown */}
            <div className="relative group hidden sm:block">
              <Button variant="outline" className="min-w-[160px] justify-between">
                {sortBy === 'newest' && 'Newest'}
                {sortBy === 'price-low' && 'Price: Low'}
                {sortBy === 'price-high' && 'Price: High'}
                {sortBy === 'popular' && 'Popular'}
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
              <div className="absolute right-0 top-full mt-1 w-full bg-card border border-border rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                {(['newest', 'popular', 'price-low', 'price-high'] as SortOption[]).map((option) => (
                  <button
                    key={option}
                    onClick={() => setSortBy(option)}
                    className={`w-full px-4 py-2 text-left text-sm hover:bg-secondary transition-colors first:rounded-t-xl last:rounded-b-xl ${
                      sortBy === option ? 'text-primary font-medium' : ''
                    }`}
                  >
                    {option === 'newest' && 'Newest'}
                    {option === 'popular' && 'Most Popular'}
                    {option === 'price-low' && 'Price: Low to High'}
                    {option === 'price-high' && 'Price: High to Low'}
                  </button>
                ))}
              </div>
            </div>

            {/* View Mode Toggle */}
            <div className="hidden sm:flex border border-border rounded-xl overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-3 transition-colors ${
                  viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'
                }`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-3 transition-colors ${
                  viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <div className="sm:hidden mb-6 p-4 bg-secondary/50 rounded-xl border border-border animate-slide-up">
              <p className="text-sm font-medium mb-3">Genre</p>
              <div className="flex flex-wrap gap-2 mb-4">
                <button
                  onClick={() => setSelectedGenre(null)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                    !selectedGenre ? 'bg-primary text-primary-foreground' : 'bg-secondary hover:bg-secondary/80'
                  }`}
                >
                  All
                </button>
                {genres.map((genre) => (
                  <button
                    key={genre.name}
                    onClick={() => setSelectedGenre(genre.name)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                      selectedGenre === genre.name
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary hover:bg-secondary/80'
                    }`}
                  >
                    {genre.name}
                  </button>
                ))}
              </div>
              <p className="text-sm font-medium mb-3">Sort By</p>
              <div className="flex flex-wrap gap-2">
                {(['newest', 'popular', 'price-low', 'price-high'] as SortOption[]).map((option) => (
                  <button
                    key={option}
                    onClick={() => setSortBy(option)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                      sortBy === option
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary hover:bg-secondary/80'
                    }`}
                  >
                    {option === 'newest' && 'Newest'}
                    {option === 'popular' && 'Popular'}
                    {option === 'price-low' && 'Price ↑'}
                    {option === 'price-high' && 'Price ↓'}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-8">
            {/* Desktop Sidebar Filters */}
            <div className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-24">
                <h3 className="font-semibold mb-4">Genres</h3>
                <div className="space-y-1">
                  <button
                    onClick={() => setSelectedGenre(null)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                      !selectedGenre ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'
                    }`}
                  >
                    <span>All Genres</span>
                    <span className="text-xs opacity-60">{mockTracks.length}</span>
                  </button>
                  {genres.map((genre) => (
                    <button
                      key={genre.name}
                      onClick={() => setSelectedGenre(genre.name)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                        selectedGenre === genre.name
                          ? 'bg-primary text-primary-foreground'
                          : 'hover:bg-secondary'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: genre.color }}
                        />
                        <span>{genre.name}</span>
                      </div>
                      <span className="text-xs opacity-60">{genre.count}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-8 p-4 bg-gradient-to-br from-primary/10 to-transparent rounded-xl border border-primary/20">
                  <h4 className="font-semibold mb-2">Go Pro</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Get 5 free tracks every month with Pro membership.
                  </p>
                  <Button size="sm" className="w-full">Learn More</Button>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="flex-1">
              {/* Results count */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-muted-foreground">
                  {contentType === 'tracks' 
                    ? `${filteredTracks.length} ${filteredTracks.length === 1 ? 'track' : 'tracks'} found`
                    : `${filteredBeats.length} ${filteredBeats.length === 1 ? 'beat' : 'beats'} found`}
                  {selectedGenre && ` in ${selectedGenre}`}
                </p>
                {selectedGenre && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedGenre(null)}
                    className="text-primary"
                  >
                    Clear filter
                  </Button>
                )}
              </div>

              {contentType === 'tracks' ? (
                // Tracks View
                filteredTracks.length === 0 ? (
                  <div className="text-center py-20">
                    <p className="text-xl font-semibold mb-2">No tracks found</p>
                    <p className="text-muted-foreground">
                      Try adjusting your search or filters
                    </p>
                  </div>
                ) : viewMode === 'grid' ? (
                  <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                    {filteredTracks.map((track) => (
                      <TrackCard key={track.id} track={track} />
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {filteredTracks.map((track) => (
                      <TrackCard key={track.id} track={track} variant="compact" />
                    ))}
                  </div>
                )
              ) : (
                // Beats View
                filteredBeats.length === 0 ? (
                  <div className="text-center py-20">
                    <p className="text-xl font-semibold mb-2">No beats found</p>
                    <p className="text-muted-foreground">
                      Try adjusting your search or filters
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredBeats.map((beat) => (
                      <BeatCard key={beat.id} beat={beat} />
                    ))}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Browse;
