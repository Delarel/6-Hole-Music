import { Play, Disc3, Headphones, TrendingUp, Sparkles, ChevronRight, Star, Zap, Music, Gift, Crown, Users, Sliders } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '../components/Navbar';
import { TrackCard } from '../components/TrackCard';
import { MusicPlayer } from '../components/MusicPlayer';
import { CartSidebar } from '../components/CartSidebar';
import { BeatCard } from '../components/BeatCard';
import { mockTracks, genres, producers, mockBeats, usePlayerStore } from '../lib/store';
import { Link } from 'wouter';

function Index() {
  const { playTrack } = usePlayerStore();
  
  const newReleases = mockTracks.filter(t => t.isNew);
  const trending = mockTracks.filter(t => t.isTrending);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <MusicPlayer />
      <CartSidebar />

      {/* Hero Section */}
      <section className="relative pt-16 min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/15 rounded-full blur-[100px] animate-float" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-border/20 rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-border/10 rounded-full" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="opacity-0 animate-slide-up stagger-1">
              <Badge className="bg-primary/10 text-primary border-primary/20 mb-6">
                <Users className="w-3 h-3 mr-1" />
                Production Collective • US Based
              </Badge>
              
              <h1 className="font-outfit text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.95] mb-6">
                <span className="block text-foreground">Five Producers.</span>
                <span className="block bg-gradient-to-r from-primary via-orange-400 to-primary bg-clip-text text-transparent">
                  Six Genres.
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-lg mb-8 leading-relaxed">
                Mr. Flip, Successful Stoner, Barry Paige, Nikky Bombay, and DJ Shotgun — crafting hip hop, lo-fi, rock, soul, electronica, and soundtracks. 
                Download and own the music. No streaming, no subscriptions.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link href="/browse">
                  <Button size="lg" className="px-8 py-6 text-lg font-semibold group">
                    <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" fill="currentColor" />
                    Explore Music
                  </Button>
                </Link>
                <a href="#subscription">
                  <Button variant="outline" size="lg" className="px-8 py-6 text-lg border-border hover:bg-secondary">
                    <Crown className="w-5 h-5 mr-2" />
                    Subscribe
                  </Button>
                </a>
              </div>

              <div className="flex items-center gap-8 mt-10 pt-10 border-t border-border">
                <div>
                  <p className="text-3xl font-outfit font-bold">5</p>
                  <p className="text-sm text-muted-foreground">Producers</p>
                </div>
                <div className="w-px h-10 bg-border" />
                <div>
                  <p className="text-3xl font-outfit font-bold">6</p>
                  <p className="text-sm text-muted-foreground">Genres</p>
                </div>
                <div className="w-px h-10 bg-border" />
                <div>
                  <p className="text-3xl font-outfit font-bold">100%</p>
                  <p className="text-sm text-muted-foreground">Ownership</p>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative opacity-0 animate-slide-up stagger-3 hidden lg:block">
              <div className="relative">
                {/* Main album art */}
                <div className="relative w-80 h-80 mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary to-orange-600 rounded-3xl rotate-6 opacity-50 blur-xl" />
                  <img
                    src={mockTracks[0].coverUrl}
                    alt="Featured"
                    className="relative w-full h-full object-cover rounded-3xl shadow-2xl border border-white/10 cursor-pointer hover:scale-105 transition-transform duration-500"
                    onClick={() => playTrack(mockTracks[0])}
                  />
                  <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg animate-pulse-glow cursor-pointer"
                       onClick={() => playTrack(mockTracks[0])}>
                    <Play className="w-6 h-6 text-primary-foreground" fill="currentColor" />
                  </div>
                </div>

                {/* Floating cards */}
                <div className="absolute -top-4 -left-4 bg-card/90 backdrop-blur-xl rounded-xl p-3 border border-border shadow-xl animate-float">
                  <div className="flex items-center gap-3">
                    <img src={mockTracks[1].coverUrl} alt="" className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <p className="text-xs font-medium">{mockTracks[1].title}</p>
                      <p className="text-[10px] text-muted-foreground">{mockTracks[1].artist}</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-8 -left-8 bg-card/90 backdrop-blur-xl rounded-xl p-3 border border-border shadow-xl animate-float" style={{ animationDelay: '0.5s' }}>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs font-medium">Trending</p>
                      <p className="text-[10px] text-muted-foreground">+234% this week</p>
                    </div>
                  </div>
                </div>

                <div className="absolute top-1/2 -right-12 bg-card/90 backdrop-blur-xl rounded-xl p-3 border border-border shadow-xl animate-float" style={{ animationDelay: '1s' }}>
                  <div className="flex items-center gap-2">
                    <Disc3 className="w-8 h-8 text-primary animate-spin" style={{ animationDuration: '3s' }} />
                    <div>
                      <p className="text-xs font-medium">Now Playing</p>
                      <p className="text-[10px] text-muted-foreground">320kbps HD</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Releases */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-primary" />
                <span className="text-sm text-primary font-medium uppercase tracking-wider">Just Dropped</span>
              </div>
              <h2 className="font-outfit text-3xl sm:text-4xl font-bold">New Releases</h2>
            </div>
            <Link href="/browse">
              <Button variant="ghost" className="group">
                View All
                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {newReleases.map((track) => (
              <TrackCard key={track.id} track={track} variant="large" />
            ))}
            {mockTracks.slice(0, 4 - newReleases.length).map((track) => (
              <TrackCard key={track.id} track={track} variant="large" />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-20 bg-gradient-to-b from-secondary/30 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-accent" />
                <span className="text-sm text-accent font-medium uppercase tracking-wider">Hot Right Now</span>
              </div>
              <h2 className="font-outfit text-3xl sm:text-4xl font-bold">Trending Tracks</h2>
            </div>
            <Link href="/browse">
              <Button variant="ghost" className="group">
                View All
                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {trending.map((track, i) => (
              <div
                key={track.id}
                className="group flex items-center gap-4 p-4 bg-card rounded-2xl border border-border hover:border-primary/50 transition-all cursor-pointer"
                onClick={() => usePlayerStore.getState().playTrack(track)}
              >
                <span className="w-8 text-2xl font-outfit font-bold text-muted-foreground/50">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={track.coverUrl} alt={track.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-6 h-6 text-white" fill="white" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold truncate">{track.title}</h3>
                  <p className="text-sm text-muted-foreground truncate">{track.artist}</p>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant="secondary" className="hidden sm:flex">
                    {track.genre}
                  </Badge>
                  <span className="text-lg font-bold text-primary">${track.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Genres Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Headphones className="w-5 h-5 text-primary" />
              <span className="text-sm text-primary font-medium uppercase tracking-wider">Explore</span>
            </div>
            <h2 className="font-outfit text-3xl sm:text-4xl font-bold">Browse by Genre</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {genres.map((genre) => (
              <Link key={genre.name} href={`/browse?genre=${genre.name}`}>
                <div
                  className="group relative p-6 rounded-2xl border border-border hover:border-transparent transition-all cursor-pointer overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${genre.color}15, transparent)` }}
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: `linear-gradient(135deg, ${genre.color}30, ${genre.color}10)` }}
                  />
                  <div className="relative">
                    <Music className="w-8 h-8 mb-3" style={{ color: genre.color }} />
                    <h3 className="font-outfit font-semibold text-lg">{genre.name}</h3>
                    <p className="text-sm text-muted-foreground">{genre.count} tracks</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Producers Section */}
      <section className="py-20 bg-gradient-to-b from-transparent via-secondary/20 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Users className="w-5 h-5 text-primary" />
              <span className="text-sm text-primary font-medium uppercase tracking-wider">The Collective</span>
            </div>
            <h2 className="font-outfit text-3xl sm:text-4xl font-bold mb-4">Meet the Producers</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Five talented artists bringing unique sounds and styles to the 6 Hole Music family.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {producers.map((producer) => (
              <div
                key={producer.id}
                className="group relative rounded-3xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-all duration-500"
              >
                {/* Background glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle at 50% 0%, ${producer.accentColor}15, transparent 70%)` }}
                />
                
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={producer.imageUrl}
                    alt={producer.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                </div>
                
                {/* Content */}
                <div className="relative p-6 -mt-16">
                  <h3 className="font-outfit text-2xl font-bold mb-1">{producer.name}</h3>
                  <p className="text-sm mb-3" style={{ color: producer.accentColor }}>{producer.role}</p>
                  <p className="text-sm text-muted-foreground mb-4">{producer.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {producer.genres.map((genre) => (
                      <Badge key={genre} variant="secondary" className="text-xs">
                        {genre}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beat Shop Section */}
      <section id="beats" className="py-20 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/20 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[120px]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sliders className="w-5 h-5 text-cyan-400" />
                <span className="text-sm text-cyan-400 font-medium uppercase tracking-wider">For Artists</span>
              </div>
              <h2 className="font-outfit text-3xl sm:text-4xl font-bold">Beat Shop</h2>
              <p className="text-muted-foreground mt-2 max-w-lg">
                Premium instrumentals with flexible licensing. Build your next hit with beats from our producers.
              </p>
            </div>
            <Link href="/browse?type=beats">
              <Button variant="outline" className="group border-cyan-500/30 hover:border-cyan-500 hover:bg-cyan-500/10">
                Browse All Beats
                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          {/* Featured Beats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockBeats.slice(0, 6).map((beat) => (
              <BeatCard key={beat.id} beat={beat} />
            ))}
          </div>

          {/* Licensing Info */}
          <div className="mt-12 p-6 rounded-2xl bg-card/50 border border-cyan-500/20 backdrop-blur-sm">
            <div className="grid sm:grid-cols-3 gap-6 text-center">
              <div>
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                  <Badge className="bg-cyan-500 text-black text-xs">BASIC</Badge>
                </div>
                <h4 className="font-semibold mb-1">Basic License</h4>
                <p className="text-sm text-muted-foreground">MP3 lease with 5,000 stream limit. Perfect for demos.</p>
              </div>
              <div>
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-purple-500/10 flex items-center justify-center">
                  <Badge className="bg-purple-500 text-white text-xs">PREMIUM</Badge>
                </div>
                <h4 className="font-semibold mb-1">Premium License</h4>
                <p className="text-sm text-muted-foreground">WAV + stems with unlimited streams. Radio ready.</p>
              </div>
              <div>
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-amber-500/10 flex items-center justify-center">
                  <Badge className="bg-amber-500 text-black text-xs">EXCLUSIVE</Badge>
                </div>
                <h4 className="font-semibold mb-1">Exclusive Rights</h4>
                <p className="text-sm text-muted-foreground">Full ownership + trackouts. The beat is yours only.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subscription Section */}
      <section id="subscription" className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-[100px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">
              <Crown className="w-3 h-3 mr-1" />
              Premium Membership
            </Badge>
            <h2 className="font-outfit text-4xl sm:text-5xl font-bold mb-4">
              Get More with{' '}
              <span className="bg-gradient-to-r from-primary to-orange-400 bg-clip-text text-transparent">
                6 Hole Pro
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Unlock exclusive benefits, free monthly downloads, and early access to new releases.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Free Tier */}
            <div className="bg-card rounded-3xl border border-border p-8">
              <h3 className="font-outfit text-xl font-bold mb-2">Free</h3>
              <p className="text-muted-foreground text-sm mb-6">Perfect for casual listeners</p>
              <div className="mb-6">
                <span className="text-4xl font-outfit font-bold">$0</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm">
                  <Play className="w-4 h-4 text-primary" />
                  20-second previews
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Music className="w-4 h-4 text-primary" />
                  Browse full catalog
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <X className="w-4 h-4" />
                  No free downloads
                </li>
              </ul>
              <Button variant="outline" className="w-full">Current Plan</Button>
            </div>

            {/* Pro Tier */}
            <div className="relative bg-gradient-to-b from-primary/10 to-card rounded-3xl border-2 border-primary p-8 scale-105">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground px-4 py-1">
                  <Star className="w-3 h-3 mr-1" fill="currentColor" />
                  Most Popular
                </Badge>
              </div>
              <h3 className="font-outfit text-xl font-bold mb-2">Pro</h3>
              <p className="text-muted-foreground text-sm mb-6">For true music lovers</p>
              <div className="mb-6">
                <span className="text-4xl font-outfit font-bold">$9.99</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm">
                  <Gift className="w-4 h-4 text-primary" />
                  <strong>5 free tracks</strong> monthly
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Zap className="w-4 h-4 text-primary" />
                  Early access to releases
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Music className="w-4 h-4 text-primary" />
                  320kbps HD quality
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Star className="w-4 h-4 text-primary" />
                  Exclusive drops
                </li>
              </ul>
              <Button className="w-full py-6 font-semibold">
                Start Free Trial
              </Button>
            </div>

            {/* Ultimate Tier */}
            <div className="bg-card rounded-3xl border border-border p-8">
              <h3 className="font-outfit text-xl font-bold mb-2">Ultimate</h3>
              <p className="text-muted-foreground text-sm mb-6">For artists and collectors</p>
              <div className="mb-6">
                <span className="text-4xl font-outfit font-bold">$24.99</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm">
                  <Gift className="w-4 h-4 text-accent" />
                  <strong>15 free tracks</strong> monthly
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Music className="w-4 h-4 text-accent" />
                  <strong>1 album</strong> monthly
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Gift className="w-4 h-4 text-accent" />
                  Exclusive merch box
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Crown className="w-4 h-4 text-accent" />
                  VIP event access
                </li>
              </ul>
              <Button variant="outline" className="w-full">Choose Ultimate</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-orange-600 flex items-center justify-center">
                <Music className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <span className="font-outfit font-bold">6 Hole Music</span>
                <p className="text-xs text-muted-foreground">Own your music. Forever.</p>
              </div>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Support</a>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 6 Hole Music. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Need to import X for the subscription section
import { X } from 'lucide-react';

export default Index;
