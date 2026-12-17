import { Song, Playlist, UserProfile, GestureCommand, NotificationItem } from '../types';

export const mockSongs: Song[] = [
  {
    id: 's1',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    coverUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=80',
    duration: '3:20',
    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/03/10/audio_c2f6d0f66a.mp3?filename=synthwave-80s-110045.mp3',
    genre: 'Energetic / Synthpop',
    isFavorite: true,
    playsCount: 412
  },
  {
    id: 's2',
    title: 'Levitating',
    artist: 'Dua Lipa',
    album: 'Future Nostalgia',
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80',
    duration: '3:23',
    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/11/06/audio_c976a26d70.mp3?filename=pop-dance-125010.mp3',
    genre: 'Party / Disco Pop',
    isFavorite: true,
    playsCount: 389
  },
  {
    id: 's3',
    title: 'Resonance',
    artist: 'HOME',
    album: 'Odyssey',
    coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=500&auto=format&fit=crop&q=80',
    duration: '3:32',
    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3',
    genre: 'Chill / Synthwave',
    isFavorite: false,
    playsCount: 295
  },
  {
    id: 's4',
    title: 'Sunflower',
    artist: 'Post Malone & Swae Lee',
    album: 'Spider-Man: Into the Spider-Verse',
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
    duration: '2:38',
    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=hip-hop-rock-beats-118000.mp3',
    genre: 'Relax / Hip-Hop',
    isFavorite: true,
    playsCount: 512
  },
  {
    id: 's5',
    title: 'Starboy',
    artist: 'The Weeknd ft. Daft Punk',
    album: 'Starboy',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=80',
    duration: '3:50',
    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/10/14/audio_9939f75d5a.mp3?filename=electronic-future-beats-117997.mp3',
    genre: 'Midnight / R&B',
    isFavorite: true,
    playsCount: 478
  },
  {
    id: 's6',
    title: 'As It Was',
    artist: 'Harry Styles',
    album: "Harry's House",
    coverUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=500&auto=format&fit=crop&q=80',
    duration: '2:47',
    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/02/22/audio_d1712a23e8.mp3?filename=chill-abstract-intention-12099.mp3',
    genre: 'Upbeat / Indie Pop',
    isFavorite: false,
    playsCount: 340
  },
  {
    id: 's7',
    title: 'Midnight City',
    artist: 'M83',
    album: "Hurry Up, We're Dreaming",
    coverUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500&auto=format&fit=crop&q=80',
    duration: '4:03',
    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/08/02/audio_884fe92db1.mp3?filename=inspiring-cinematic-ambient-116199.mp3',
    genre: 'Chill / Dream Pop',
    isFavorite: true,
    playsCount: 310
  },
  {
    id: 's8',
    title: 'Clair de Lune (Focus Mix)',
    artist: 'Claude Debussy & Chillhop',
    album: 'Focus & Deep Work',
    coverUrl: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=500&auto=format&fit=crop&q=80',
    duration: '3:45',
    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a73467.mp3?filename=ambient-piano-10781.mp3',
    genre: 'Focus / Lo-Fi Classical',
    isFavorite: false,
    playsCount: 220
  }
];

export const mockPlaylists: Playlist[] = [
  {
    id: 'p1',
    name: '🔥 Energetic & Workout Flow',
    description: 'High tempo chart-toppers to power your workouts and active sessions with hand gesture skips.',
    coverUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=80',
    songCount: 18,
    createdDate: '2026-06-12',
    songs: [mockSongs[0], mockSongs[1], mockSongs[4], mockSongs[5]]
  },
  {
    id: 'p2',
    name: '☕ Deep Focus & Lo-Fi Study',
    description: 'Calming instrumental textures and lo-fi beats for maximum productivity and concentration.',
    coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=500&auto=format&fit=crop&q=80',
    songCount: 24,
    createdDate: '2026-07-01',
    songs: [mockSongs[2], mockSongs[3], mockSongs[7]]
  },
  {
    id: 'p3',
    name: '🌙 Midnight Chill & R&B',
    description: 'Atmospheric synthwave and late-night R&B hits curated by Gestune AI recommendation engine.',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=80',
    songCount: 15,
    createdDate: '2026-07-20',
    songs: [mockSongs[4], mockSongs[6], mockSongs[2], mockSongs[3]]
  }
];

export const gestureGuideList: GestureCommand[] = [
  {
    gesture: 'thumb_up',
    emoji: '👍',
    name: 'Thumb Up',
    action: 'Play',
    description: 'Resumes music playback instantly.'
  },
  {
    gesture: 'fist',
    emoji: '✊',
    name: 'Fist',
    action: 'Pause',
    description: 'Pauses active music stream.'
  },
  {
    gesture: 'right',
    emoji: '👉',
    name: 'Point Right',
    action: 'Next Song',
    description: 'Skips to the next track in current queue.'
  },
  {
    gesture: 'left',
    emoji: '👈',
    name: 'Point Left',
    action: 'Previous Song',
    description: 'Rewinds to previous track.'
  },
  {
    gesture: 'peace',
    emoji: '✌️',
    name: 'Peace Sign',
    action: 'Volume Up',
    description: 'Increases output volume level by 15%.'
  },
  {
    gesture: 'rock',
    emoji: '🤟',
    name: 'Rock / Love',
    action: 'Favorite',
    description: 'Adds or removes track from Favorites.'
  }
];

export const initialUserProfile: UserProfile = {
  name: 'Alex Vance',
  email: 'alex.vance@gestune.ai',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
  totalSongsPlayed: 1428,
  favoriteGenre: 'Energetic / Synthpop',
  memberSince: 'March 2026'
};

export const mockNotifications: NotificationItem[] = [
  {
    id: 'n1',
    title: 'AI Gesture Calibrated',
    message: 'Camera lighting optimal. Gesture recognition precision updated to 99.4%.',
    time: '10m ago',
    read: false,
    type: 'gesture'
  },
  {
    id: 'n2',
    title: 'New Playlist Ready',
    message: 'Midnight Chill & R&B has been generated based on your hand gesture patterns.',
    time: '2h ago',
    read: false,
    type: 'playlist'
  },
  {
    id: 'n3',
    title: 'Gestune v2.4 Live',
    message: 'New Peace sign (✌️) volume boost gesture unlocked!',
    time: '1d ago',
    read: true,
    type: 'system'
  }
];
