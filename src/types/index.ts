export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  duration: string; // e.g. "3:45"
  audioUrl: string;
  genre: string;
  isFavorite?: boolean;
  playsCount?: number;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  coverUrl: string;
  songCount: number;
  createdDate: string;
  songs: Song[];
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl: string;
  totalSongsPlayed: number;
  favoriteGenre: string;
  memberSince: string;
}

export type GestureType = 'thumb_up' | 'fist' | 'right' | 'left' | 'peace' | 'rock' | 'open_palm' | 'none';

export interface GestureCommand {
  gesture: GestureType;
  emoji: string;
  name: string;
  action: string;
  description: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'gesture' | 'playlist' | 'system';
}
