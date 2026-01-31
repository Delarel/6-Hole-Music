import { create } from 'zustand';

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  price: number;
  genre: string;
  coverUrl: string;
  isNew?: boolean;
  isTrending?: boolean;
}

export interface CartItem {
  track: Track;
  format: 'mp3' | 'mp4';
  quantity: number;
}

interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  isPlayerOpen: boolean;
  setCurrentTrack: (track: Track | null) => void;
  setIsPlaying: (playing: boolean) => void;
  setIsPlayerOpen: (open: boolean) => void;
  playTrack: (track: Track) => void;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (track: Track, format: 'mp3' | 'mp4') => void;
  removeItem: (trackId: string) => void;
  updateFormat: (trackId: string, format: 'mp3' | 'mp4') => void;
  clearCart: () => void;
  setIsOpen: (open: boolean) => void;
  getTotal: () => number;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  currentTrack: null,
  isPlaying: false,
  isPlayerOpen: false,
  setCurrentTrack: (track) => set({ currentTrack: track }),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setIsPlayerOpen: (open) => set({ isPlayerOpen: open }),
  playTrack: (track) => set({ currentTrack: track, isPlaying: true, isPlayerOpen: true }),
}));

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  isOpen: false,
  addItem: (track, format) => set((state) => {
    const existingIndex = state.items.findIndex(item => item.track.id === track.id);
    if (existingIndex >= 0) {
      return state;
    }
    return { items: [...state.items, { track, format, quantity: 1 }] };
  }),
  removeItem: (trackId) => set((state) => ({
    items: state.items.filter(item => item.track.id !== trackId)
  })),
  updateFormat: (trackId, format) => set((state) => ({
    items: state.items.map(item =>
      item.track.id === trackId ? { ...item, format } : item
    )
  })),
  clearCart: () => set({ items: [] }),
  setIsOpen: (open) => set({ isOpen: open }),
  getTotal: () => get().items.reduce((sum, item) => sum + item.track.price * item.quantity, 0),
}));

// The Producers - 6 Hole Music Collective
export const producers = [
  {
    id: 'mr-flip',
    name: 'Mr. Flip',
    role: 'Founder & Lead Producer',
    description: 'Pioneering the collective with versatile production across hip hop and rock.',
    imageUrl: 'https://images.unsplash.com/photo-1516223725307-6f76b9ec8742?w=400&q=80',
    genres: ['Hip Hop', 'Rock'],
    accentColor: '#ef4444',
  },
  {
    id: 'successful-stoner',
    name: 'Successful Stoner',
    role: 'Lo-Fi & Soul Specialist',
    description: 'Crafting laid-back vibes and soulful textures that define our chill sound.',
    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80',
    genres: ['Lo-Fi', 'Soul'],
    accentColor: '#8b5cf6',
  },
  {
    id: 'barry-paige',
    name: 'Barry Paige',
    role: 'Soundtrack & Cinematic',
    description: 'Scoring emotions through orchestral and cinematic compositions.',
    imageUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&q=80',
    genres: ['Soundtrack'],
    accentColor: '#3b82f6',
  },
  {
    id: 'nikky-bombay',
    name: 'Nikky Bombay',
    role: 'Electronica & House',
    description: 'Bringing high-energy electronic beats and futuristic soundscapes.',
    imageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&q=80',
    genres: ['Electronica'],
    accentColor: '#22c55e',
  },
  {
    id: 'dj-shotgun',
    name: 'DJ Shotgun',
    role: 'Urban & Hip Hop',
    description: 'Mastering the art of hard-hitting drums and urban street anthems.',
    imageUrl: 'https://images.unsplash.com/photo-1504898770365-14faca6a7320?w=400&q=80',
    genres: ['Hip Hop', 'Soul'],
    accentColor: '#f59e0b',
  },
];

// Mock data for tracks - Productions from the collective
export const mockTracks: Track[] = [
  {
    id: '1',
    title: 'Night Drive',
    artist: 'Mr. Flip',
    album: 'Urban Pulse',
    duration: '3:45',
    price: 2.99,
    genre: 'Hip Hop',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80',
    isNew: true,
  },
  {
    id: '2',
    title: 'Rainy Afternoons',
    artist: 'Successful Stoner',
    album: 'Quiet Hours',
    duration: '4:12',
    price: 1.99,
    genre: 'Lo-Fi',
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80',
    isTrending: true,
  },
  {
    id: '3',
    title: 'Voltage',
    artist: 'Mr. Flip',
    album: 'Raw Energy',
    duration: '3:28',
    price: 2.49,
    genre: 'Rock',
    coverUrl: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&q=80',
    isNew: true,
    isTrending: true,
  },
  {
    id: '4',
    title: 'Golden Hour',
    artist: 'DJ Shotgun',
    album: 'Vintage Vibes',
    duration: '5:20',
    price: 3.49,
    genre: 'Soul',
    coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&q=80',
  },
  {
    id: '5',
    title: 'Block Party',
    artist: 'DJ Shotgun',
    album: 'Street Sounds',
    duration: '3:15',
    price: 1.99,
    genre: 'Hip Hop',
    coverUrl: 'https://images.unsplash.com/photo-1504898770365-14faca6a7320?w=400&q=80',
    isTrending: true,
  },
  {
    id: '6',
    title: 'The Chase',
    artist: 'Barry Paige',
    album: 'Cinematic',
    duration: '6:45',
    price: 3.99,
    genre: 'Soundtrack',
    coverUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&q=80',
  },
  {
    id: '7',
    title: 'Neon Dreams',
    artist: 'Nikky Bombay',
    album: 'Electric Nights',
    duration: '4:30',
    price: 2.99,
    genre: 'Electronica',
    coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&q=80',
    isNew: true,
  },
  {
    id: '8',
    title: 'Midnight Study',
    artist: 'Successful Stoner',
    album: 'Focus Flow',
    duration: '3:55',
    price: 2.49,
    genre: 'Lo-Fi',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=80',
    isTrending: true,
  },
];

export const genres = [
  { name: 'Hip Hop', color: '#ef4444', count: 145 },
  { name: 'Lo-Fi', color: '#8b5cf6', count: 112 },
  { name: 'Rock', color: '#f59e0b', count: 98 },
  { name: 'Soul', color: '#22c55e', count: 87 },
  { name: 'Electronica', color: '#3b82f6', count: 134 },
  { name: 'Soundtrack', color: '#ec4899', count: 76 },
];

// Beat Shop Data
export interface Beat {
  id: string;
  name: string;
  producer: string;
  bpm: number;
  key: string;
  genre: string;
  coverUrl: string;
  pricing: {
    basic: number;
    premium: number;
    exclusive: number;
  };
  isNew?: boolean;
  isFeatured?: boolean;
}

export const mockBeats: Beat[] = [
  {
    id: 'beat-1',
    name: 'Trap Symphony',
    producer: 'Mr. Flip',
    bpm: 140,
    key: 'C Minor',
    genre: 'Hip Hop',
    coverUrl: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&q=80',
    pricing: { basic: 29.99, premium: 79.99, exclusive: 299.99 },
    isNew: true,
    isFeatured: true,
  },
  {
    id: 'beat-2',
    name: 'Cloudy Daze',
    producer: 'Successful Stoner',
    bpm: 85,
    key: 'G Major',
    genre: 'Lo-Fi',
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80',
    pricing: { basic: 24.99, premium: 59.99, exclusive: 199.99 },
    isFeatured: true,
  },
  {
    id: 'beat-3',
    name: 'Digital Storm',
    producer: 'Nikky Bombay',
    bpm: 128,
    key: 'A Minor',
    genre: 'Electronica',
    coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&q=80',
    pricing: { basic: 34.99, premium: 89.99, exclusive: 349.99 },
    isNew: true,
  },
  {
    id: 'beat-4',
    name: 'Midnight Bounce',
    producer: 'DJ Shotgun',
    bpm: 95,
    key: 'D Minor',
    genre: 'Hip Hop',
    coverUrl: 'https://images.unsplash.com/photo-1504898770365-14faca6a7320?w=400&q=80',
    pricing: { basic: 29.99, premium: 69.99, exclusive: 249.99 },
  },
  {
    id: 'beat-5',
    name: 'Vinyl Warmth',
    producer: 'Successful Stoner',
    bpm: 72,
    key: 'E Minor',
    genre: 'Soul',
    coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&q=80',
    pricing: { basic: 24.99, premium: 59.99, exclusive: 199.99 },
    isFeatured: true,
  },
  {
    id: 'beat-6',
    name: 'Epic Journey',
    producer: 'Barry Paige',
    bpm: 110,
    key: 'F Major',
    genre: 'Soundtrack',
    coverUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&q=80',
    pricing: { basic: 39.99, premium: 99.99, exclusive: 399.99 },
    isNew: true,
  },
];
