import { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Lock, Music, Disc, Package, Settings, BarChart3, TrendingUp, DollarSign, 
  ShoppingCart, LogOut, ChevronRight, Eye, EyeOff, Plus, Trash2, Edit2, 
  Upload, X, Image, FileAudio, Check, AlertCircle, GripVertical
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { mockTracks, mockBeats, genres, producers, Track, Beat } from '../lib/store';

type AdminSection = 'overview' | 'tracks' | 'beats' | 'orders' | 'settings';

const ADMIN_PASSWORD = '6hole2024';

// File upload component with drag and drop
interface FileUploadProps {
  accept: string;
  label: string;
  icon: React.ElementType;
  onFileSelect: (file: File) => void;
  currentFile?: File | null;
  preview?: string;
}

function FileUpload({ accept, label, icon: Icon, onFileSelect, currentFile, preview }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragIn = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragOut = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      simulateUpload(file);
    }
  }, []);

  const simulateUpload = (file: File) => {
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev === null) return 0;
        if (prev >= 100) {
          clearInterval(interval);
          onFileSelect(file);
          return null;
        }
        return prev + 10;
      });
    }, 100);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      simulateUpload(files[0]);
    }
  };

  return (
    <div
      onDragEnter={handleDragIn}
      onDragLeave={handleDragOut}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className={`relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
        isDragging 
          ? 'border-primary bg-primary/10' 
          : currentFile || preview
            ? 'border-accent bg-accent/5'
            : 'border-border hover:border-primary/50 hover:bg-secondary/30'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
      />
      
      {uploadProgress !== null ? (
        <div className="space-y-3">
          <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mx-auto animate-pulse">
            <Icon className="w-6 h-6 text-primary" />
          </div>
          <div className="w-full bg-secondary rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300" 
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
          <p className="text-sm text-muted-foreground">Uploading... {uploadProgress}%</p>
        </div>
      ) : preview ? (
        <div className="space-y-3">
          <img src={preview} alt="Preview" className="w-20 h-20 object-cover rounded-xl mx-auto" />
          <p className="text-sm text-accent font-medium flex items-center justify-center gap-1">
            <Check className="w-4 h-4" /> Image uploaded
          </p>
        </div>
      ) : currentFile ? (
        <div className="space-y-3">
          <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mx-auto">
            <Check className="w-6 h-6 text-accent" />
          </div>
          <p className="text-sm font-medium">{currentFile.name}</p>
          <p className="text-xs text-muted-foreground">{(currentFile.size / 1024 / 1024).toFixed(2)} MB</p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mx-auto">
            <Icon className="w-6 h-6 text-muted-foreground" />
          </div>
          <div>
            <p className="text-sm font-medium">{label}</p>
            <p className="text-xs text-muted-foreground">Drag & drop or click to browse</p>
          </div>
        </div>
      )}
    </div>
  );
}

// Track Form Modal
interface TrackFormProps {
  track?: Track | null;
  onSave: (track: Partial<Track>) => void;
  onClose: () => void;
}

function TrackForm({ track, onSave, onClose }: TrackFormProps) {
  const [formData, setFormData] = useState({
    title: track?.title || '',
    artist: track?.artist || 'Mr. Flip',
    album: track?.album || '',
    genre: track?.genre || 'Hip Hop',
    duration: track?.duration || '',
    price: track?.price || 2.99,
  });
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string>(track?.coverUrl || '');

  const handleCoverSelect = (file: File) => {
    setCoverFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setCoverPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      id: track?.id || `track-${Date.now()}`,
      coverUrl: coverPreview || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between">
          <h2 className="font-outfit text-xl font-bold">{track ? 'Edit Track' : 'Add New Track'}</h2>
          <button onClick={onClose} className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <FileUpload
              accept="audio/*"
              label="Upload Audio File"
              icon={FileAudio}
              onFileSelect={setAudioFile}
              currentFile={audioFile}
            />
            <FileUpload
              accept="image/*"
              label="Upload Cover Art"
              icon={Image}
              onFileSelect={handleCoverSelect}
              currentFile={coverFile}
              preview={coverPreview}
            />
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-muted-foreground mb-2">Track Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Enter track title"
                required
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-2">Artist *</label>
              <select
                value={formData.artist}
                onChange={(e) => setFormData({ ...formData, artist: e.target.value })}
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {producers.map((p) => (
                  <option key={p.id} value={p.name}>{p.name}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-muted-foreground mb-2">Album</label>
              <input
                type="text"
                value={formData.album}
                onChange={(e) => setFormData({ ...formData, album: e.target.value })}
                placeholder="Album name"
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-2">Genre *</label>
              <select
                value={formData.genre}
                onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {genres.map((g) => (
                  <option key={g.name} value={g.name}>{g.name}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-muted-foreground mb-2">Duration (e.g., 3:45)</label>
              <input
                type="text"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="0:00"
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-2">Price (USD) *</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          
          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              {track ? 'Save Changes' : 'Add Track'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Beat Form Modal
interface BeatFormProps {
  beat?: Beat | null;
  onSave: (beat: Partial<Beat>) => void;
  onClose: () => void;
}

function BeatForm({ beat, onSave, onClose }: BeatFormProps) {
  const [formData, setFormData] = useState({
    name: beat?.name || '',
    producer: beat?.producer || 'Mr. Flip',
    bpm: beat?.bpm || 120,
    key: beat?.key || 'C Minor',
    genre: beat?.genre || 'Hip Hop',
    basicPrice: beat?.pricing.basic || 29.99,
    premiumPrice: beat?.pricing.premium || 79.99,
    exclusivePrice: beat?.pricing.exclusive || 299.99,
  });
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string>(beat?.coverUrl || '');

  const keys = ['C Major', 'C Minor', 'D Major', 'D Minor', 'E Major', 'E Minor', 'F Major', 'F Minor', 'G Major', 'G Minor', 'A Major', 'A Minor', 'B Major', 'B Minor'];

  const handleCoverSelect = (file: File) => {
    setCoverFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setCoverPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: beat?.id || `beat-${Date.now()}`,
      name: formData.name,
      producer: formData.producer,
      bpm: formData.bpm,
      key: formData.key,
      genre: formData.genre,
      coverUrl: coverPreview || 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&q=80',
      pricing: {
        basic: formData.basicPrice,
        premium: formData.premiumPrice,
        exclusive: formData.exclusivePrice,
      },
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between">
          <h2 className="font-outfit text-xl font-bold">{beat ? 'Edit Beat' : 'Add New Beat'}</h2>
          <button onClick={onClose} className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <FileUpload
              accept="audio/*"
              label="Upload Beat Audio"
              icon={FileAudio}
              onFileSelect={setAudioFile}
              currentFile={audioFile}
            />
            <FileUpload
              accept="image/*"
              label="Upload Cover Art"
              icon={Image}
              onFileSelect={handleCoverSelect}
              currentFile={coverFile}
              preview={coverPreview}
            />
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-muted-foreground mb-2">Beat Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter beat name"
                required
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-2">Producer *</label>
              <select
                value={formData.producer}
                onChange={(e) => setFormData({ ...formData, producer: e.target.value })}
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {producers.map((p) => (
                  <option key={p.id} value={p.name}>{p.name}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-muted-foreground mb-2">BPM *</label>
              <input
                type="number"
                min="40"
                max="200"
                value={formData.bpm}
                onChange={(e) => setFormData({ ...formData, bpm: parseInt(e.target.value) })}
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-2">Key *</label>
              <select
                value={formData.key}
                onChange={(e) => setFormData({ ...formData, key: e.target.value })}
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {keys.map((k) => (
                  <option key={k} value={k}>{k}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-2">Genre *</label>
              <select
                value={formData.genre}
                onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {genres.map((g) => (
                  <option key={g.name} value={g.name}>{g.name}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="bg-secondary/50 border border-border rounded-xl p-4">
            <h3 className="font-outfit font-semibold mb-4">License Pricing</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Basic ($)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.basicPrice}
                  onChange={(e) => setFormData({ ...formData, basicPrice: parseFloat(e.target.value) })}
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Premium ($)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.premiumPrice}
                  onChange={(e) => setFormData({ ...formData, premiumPrice: parseFloat(e.target.value) })}
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Exclusive ($)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.exclusivePrice}
                  onChange={(e) => setFormData({ ...formData, exclusivePrice: parseFloat(e.target.value) })}
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </div>
          
          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              {beat ? 'Save Changes' : 'Add Beat'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function AdminLogin({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    setTimeout(() => {
      if (password === ADMIN_PASSWORD) {
        localStorage.setItem('desi_admin_auth', 'true');
        onLogin();
      } else {
        setError('Invalid password');
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-[120px]" />
      </div>
      
      <div className="relative w-full max-w-md">
        <div className="bg-card border border-border rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-primary" />
            </div>
            <h1 className="font-outfit text-2xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground text-sm">Enter your password to access the dashboard</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 pr-12 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            
            {error && (
              <p className="text-destructive text-sm text-center">{error}</p>
            )}
            
            <Button 
              type="submit" 
              className="w-full py-6 text-lg font-semibold"
              disabled={isLoading || !password}
            >
              {isLoading ? 'Authenticating...' : 'Access Dashboard'}
            </Button>
          </form>
          
          <p className="text-center text-muted-foreground text-xs mt-6">
            6 Hole Music • Admin Portal
          </p>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, trend, color }: { 
  title: string; 
  value: string | number; 
  icon: React.ElementType;
  trend?: string;
  color: string;
}) {
  return (
    <div className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${color}20` }}>
          <Icon className="w-6 h-6" style={{ color }} />
        </div>
        {trend && (
          <div className="flex items-center gap-1 text-accent text-sm font-medium">
            <TrendingUp className="w-3 h-3" />
            {trend}
          </div>
        )}
      </div>
      <p className="text-3xl font-outfit font-bold mb-1">{value}</p>
      <p className="text-muted-foreground text-sm">{title}</p>
    </div>
  );
}

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [activeSection, setActiveSection] = useState<AdminSection>('overview');
  const [tracks, setTracks] = useState<Track[]>(mockTracks);
  const [beats, setBeats] = useState<Beat[]>(mockBeats);
  const [showTrackForm, setShowTrackForm] = useState(false);
  const [showBeatForm, setShowBeatForm] = useState(false);
  const [editingTrack, setEditingTrack] = useState<Track | null>(null);
  const [editingBeat, setEditingBeat] = useState<Beat | null>(null);

  const navItems = [
    { id: 'overview' as AdminSection, label: 'Overview', icon: BarChart3 },
    { id: 'tracks' as AdminSection, label: 'Tracks', icon: Music },
    { id: 'beats' as AdminSection, label: 'Beats', icon: Disc },
    { id: 'orders' as AdminSection, label: 'Orders', icon: Package },
    { id: 'settings' as AdminSection, label: 'Settings', icon: Settings },
  ];

  const handleSaveTrack = (trackData: Partial<Track>) => {
    if (editingTrack) {
      setTracks(tracks.map(t => t.id === editingTrack.id ? { ...t, ...trackData } as Track : t));
    } else {
      setTracks([...tracks, trackData as Track]);
    }
    setEditingTrack(null);
  };

  const handleDeleteTrack = (id: string) => {
    if (confirm('Are you sure you want to delete this track?')) {
      setTracks(tracks.filter(t => t.id !== id));
    }
  };

  const handleSaveBeat = (beatData: Partial<Beat>) => {
    if (editingBeat) {
      setBeats(beats.map(b => b.id === editingBeat.id ? { ...b, ...beatData } as Beat : b));
    } else {
      setBeats([...beats, beatData as Beat]);
    }
    setEditingBeat(null);
  };

  const handleDeleteBeat = (id: string) => {
    if (confirm('Are you sure you want to delete this beat?')) {
      setBeats(beats.filter(b => b.id !== id));
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div className="space-y-8">
            <div>
              <h2 className="font-outfit text-2xl font-bold mb-2">Dashboard Overview</h2>
              <p className="text-muted-foreground">Welcome back! Here's what's happening with your music store.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard 
                title="Total Tracks" 
                value={tracks.length} 
                icon={Music} 
                trend="+12%" 
                color="#ff6b35" 
              />
              <StatCard 
                title="Total Beats" 
                value={beats.length} 
                icon={Disc} 
                trend="+8%" 
                color="#8b5cf6" 
              />
              <StatCard 
                title="Total Sales" 
                value="$4,234" 
                icon={DollarSign} 
                trend="+24%" 
                color="#22c55e" 
              />
              <StatCard 
                title="Pending Orders" 
                value={12} 
                icon={ShoppingCart} 
                color="#3b82f6" 
              />
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Recent Tracks */}
              <div className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-outfit font-semibold">Recent Tracks</h3>
                  <Button variant="ghost" size="sm" onClick={() => setActiveSection('tracks')}>
                    View All <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
                <div className="space-y-3">
                  {tracks.slice(0, 4).map((track) => (
                    <div key={track.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 transition-colors">
                      <img src={track.coverUrl} alt={track.title} className="w-10 h-10 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{track.title}</p>
                        <p className="text-xs text-muted-foreground">{track.artist}</p>
                      </div>
                      <span className="text-sm font-semibold text-primary">${track.price}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Beats */}
              <div className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-outfit font-semibold">Recent Beats</h3>
                  <Button variant="ghost" size="sm" onClick={() => setActiveSection('beats')}>
                    View All <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
                <div className="space-y-3">
                  {beats.slice(0, 4).map((beat) => (
                    <div key={beat.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 transition-colors">
                      <img src={beat.coverUrl} alt={beat.name} className="w-10 h-10 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{beat.name}</p>
                        <p className="text-xs text-muted-foreground">{beat.producer} • {beat.bpm} BPM</p>
                      </div>
                      <span className="text-sm font-semibold text-primary">${beat.pricing.basic}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'tracks':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-outfit text-2xl font-bold mb-2">Tracks Management</h2>
                <p className="text-muted-foreground">Manage your music catalog</p>
              </div>
              <Button className="gap-2" onClick={() => { setEditingTrack(null); setShowTrackForm(true); }}>
                <Plus className="w-4 h-4" />
                Add New Track
              </Button>
            </div>
            
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary/30">
                    <th className="text-left p-4 font-medium text-muted-foreground">Track</th>
                    <th className="text-left p-4 font-medium text-muted-foreground hidden md:table-cell">Artist</th>
                    <th className="text-left p-4 font-medium text-muted-foreground hidden lg:table-cell">Genre</th>
                    <th className="text-left p-4 font-medium text-muted-foreground hidden lg:table-cell">Duration</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Price</th>
                    <th className="text-right p-4 font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tracks.map((track) => (
                    <tr key={track.id} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img src={track.coverUrl} alt={track.title} className="w-10 h-10 rounded-lg object-cover" />
                          <div>
                            <p className="font-medium">{track.title}</p>
                            <p className="text-xs text-muted-foreground md:hidden">{track.artist}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 hidden md:table-cell text-muted-foreground">{track.artist}</td>
                      <td className="p-4 hidden lg:table-cell">
                        <span className="px-2 py-1 bg-secondary rounded-lg text-xs">{track.genre}</span>
                      </td>
                      <td className="p-4 hidden lg:table-cell text-muted-foreground">{track.duration}</td>
                      <td className="p-4 font-semibold text-primary">${track.price}</td>
                      <td className="p-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => { setEditingTrack(track); setShowTrackForm(true); }}
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                            onClick={() => handleDeleteTrack(track.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      
      case 'beats':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-outfit text-2xl font-bold mb-2">Beats Management</h2>
                <p className="text-muted-foreground">Manage your instrumental catalog</p>
              </div>
              <Button className="gap-2" onClick={() => { setEditingBeat(null); setShowBeatForm(true); }}>
                <Plus className="w-4 h-4" />
                Add New Beat
              </Button>
            </div>
            
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary/30">
                    <th className="text-left p-4 font-medium text-muted-foreground">Beat</th>
                    <th className="text-left p-4 font-medium text-muted-foreground hidden md:table-cell">Producer</th>
                    <th className="text-left p-4 font-medium text-muted-foreground hidden lg:table-cell">BPM / Key</th>
                    <th className="text-left p-4 font-medium text-muted-foreground hidden lg:table-cell">Genre</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Pricing</th>
                    <th className="text-right p-4 font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {beats.map((beat) => (
                    <tr key={beat.id} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img src={beat.coverUrl} alt={beat.name} className="w-10 h-10 rounded-lg object-cover" />
                          <div>
                            <p className="font-medium">{beat.name}</p>
                            <p className="text-xs text-muted-foreground md:hidden">{beat.producer}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 hidden md:table-cell text-muted-foreground">{beat.producer}</td>
                      <td className="p-4 hidden lg:table-cell text-muted-foreground">{beat.bpm} BPM • {beat.key}</td>
                      <td className="p-4 hidden lg:table-cell">
                        <span className="px-2 py-1 bg-secondary rounded-lg text-xs">{beat.genre}</span>
                      </td>
                      <td className="p-4">
                        <div className="text-sm">
                          <span className="font-semibold text-primary">${beat.pricing.basic}</span>
                          <span className="text-muted-foreground"> - ${beat.pricing.exclusive}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => { setEditingBeat(beat); setShowBeatForm(true); }}
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                            onClick={() => handleDeleteBeat(beat.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      
      case 'orders':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="font-outfit text-2xl font-bold mb-2">Orders</h2>
              <p className="text-muted-foreground">View and manage customer orders</p>
            </div>
            
            <div className="bg-card border border-border rounded-2xl p-12 text-center">
              <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-outfit font-semibold text-lg mb-2">No orders yet</h3>
              <p className="text-muted-foreground text-sm">Orders will appear here once customers start purchasing</p>
            </div>
          </div>
        );
      
      case 'settings':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="font-outfit text-2xl font-bold mb-2">Settings</h2>
              <p className="text-muted-foreground">Configure your store settings</p>
            </div>
            
            <div className="bg-card border border-border rounded-2xl p-6 space-y-6">
              <div>
                <h3 className="font-outfit font-semibold mb-4">Store Information</h3>
                <div className="grid gap-4">
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Store Name</label>
                    <input 
                      type="text" 
                      defaultValue="6 Hole Music" 
                      className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Contact Email</label>
                    <input 
                      type="email" 
                      defaultValue="admin@6holemusic.com" 
                      className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-border">
                <Button>Save Changes</Button>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border flex flex-col min-h-screen fixed left-0 top-0">
        <div className="p-6 border-b border-border">
          <h1 className="font-outfit text-xl font-bold text-primary">6 Hole Music</h1>
          <p className="text-xs text-muted-foreground">Admin Dashboard</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                activeSection === item.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
        
        <div className="p-4 border-t border-border">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        {renderContent()}
      </main>

      {/* Track Form Modal */}
      {showTrackForm && (
        <TrackForm
          track={editingTrack}
          onSave={handleSaveTrack}
          onClose={() => { setShowTrackForm(false); setEditingTrack(null); }}
        />
      )}

      {/* Beat Form Modal */}
      {showBeatForm && (
        <BeatForm
          beat={editingBeat}
          onSave={handleSaveBeat}
          onClose={() => { setShowBeatForm(false); setEditingBeat(null); }}
        />
      )}
    </div>
  );
}

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const authStatus = localStorage.getItem('desi_admin_auth');
    setIsAuthenticated(authStatus === 'true');
    setIsChecking(false);
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('desi_admin_auth');
    setIsAuthenticated(false);
  };

  if (isChecking) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  return <AdminDashboard onLogout={handleLogout} />;
}
