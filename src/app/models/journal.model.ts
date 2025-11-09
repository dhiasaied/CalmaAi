import { EmotionAnalysis } from './emotion.model';

export interface JournalEntry {
  id: string;
  date: Date;
  content: string;
  emotionAnalysis?: EmotionAnalysis;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface JournalStats {
  totalEntries: number;
  entriesThisWeek: number;
  entriesThisMonth: number;
  averageMood: number;
  mostCommonEmotion: string;
  streak: number; // days
}

