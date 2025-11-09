export enum EmotionType {
  JOY = 'joy',
  SADNESS = 'sadness',
  ANGER = 'anger',
  FEAR = 'fear',
  SURPRISE = 'surprise',
  DISGUST = 'disgust',
  NEUTRAL = 'neutral',
  ANXIETY = 'anxiety',
  CALM = 'calm',
  EXCITEMENT = 'excitement'
}

export interface Emotion {
  type: EmotionType;
  intensity: number; // 0-100
  timestamp: Date;
}

export interface EmotionAnalysis {
  primaryEmotion: EmotionType;
  emotions: Emotion[];
  sentiment: 'positive' | 'neutral' | 'negative';
  score: number; // -100 to 100
  keywords: string[];
}

