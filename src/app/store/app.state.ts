import { JournalEntry, JournalStats } from '../models/journal.model';
import { EmotionAnalysis } from '../models/emotion.model';
import { User, UserPreferences } from '../models/user.model';
import { MusicTrack } from '../models/music.model';

export interface AppState {
  journal: JournalState;
  user: UserState;
  music: MusicState;
}

export interface JournalState {
  entries: JournalEntry[];
  currentEntry: JournalEntry | null;
  stats: JournalStats | null;
  loading: boolean;
  error: string | null;
}

export interface UserState {
  user: User | null;
  preferences: UserPreferences;
  loading: boolean;
  error: string | null;
}

export interface MusicState {
  currentTrack: MusicTrack | null;
  isPlaying: boolean;
  volume: number;
  loading: boolean;
  error: string | null;
}

export const initialState: AppState = {
  journal: {
    entries: [],
    currentEntry: null,
    stats: null,
    loading: false,
    error: null
  },
  user: {
    user: null,
    preferences: {
      theme: 'light',
      musicEnabled: true,
      musicVolume: 50,
      notificationsEnabled: true,
      language: 'fr'
    },
    loading: false,
    error: null
  },
  music: {
    currentTrack: null,
    isPlaying: false,
    volume: 50,
    loading: false,
    error: null
  }
};

