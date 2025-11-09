export interface CoachMessage {
  id: string;
  type: 'advice' | 'affirmation' | 'activity' | 'encouragement';
  content: string;
  timestamp: Date;
  emotionContext?: string;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  duration: number; // minutes
  category: 'meditation' | 'breathing' | 'exercise' | 'creative' | 'social';
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Affirmation {
  id: string;
  text: string;
  category: string;
  emotionType: string;
}

