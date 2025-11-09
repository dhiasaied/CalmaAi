import { EmotionType } from './emotion.model';

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  url: string;
  duration: number;
  emotionType: EmotionType;
  mood: 'calm' | 'energetic' | 'melancholic' | 'uplifting';
}

export interface Playlist {
  id: string;
  name: string;
  tracks: MusicTrack[];
  emotionType: EmotionType;
}

