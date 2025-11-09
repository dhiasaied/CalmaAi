import { Injectable } from '@angular/core';
import { EmotionType } from '../models/emotion.model';

/**
 * Service partagé pour les utilitaires liés aux émotions
 * Évite la duplication de code entre les composants
 */
@Injectable({
  providedIn: 'root'
})
export class EmotionUtilsService {
  
  /**
   * Emotion labels in English
   */
  readonly emotionLabels: Record<EmotionType, string> = {
    [EmotionType.JOY]: 'Joy',
    [EmotionType.SADNESS]: 'Sadness',
    [EmotionType.ANGER]: 'Anger',
    [EmotionType.FEAR]: 'Fear',
    [EmotionType.SURPRISE]: 'Surprise',
    [EmotionType.DISGUST]: 'Disgust',
    [EmotionType.NEUTRAL]: 'Neutral',
    [EmotionType.ANXIETY]: 'Anxiety',
    [EmotionType.CALM]: 'Calm',
    [EmotionType.EXCITEMENT]: 'Excitement'
  };

  /**
   * Couleurs Tailwind pour chaque émotion
   */
  readonly emotionColors: Record<EmotionType, { bg: string; text: string }> = {
    [EmotionType.JOY]: { bg: 'bg-yellow-200', text: 'text-yellow-800' },
    [EmotionType.SADNESS]: { bg: 'bg-blue-200', text: 'text-blue-800' },
    [EmotionType.ANGER]: { bg: 'bg-red-200', text: 'text-red-800' },
    [EmotionType.FEAR]: { bg: 'bg-purple-200', text: 'text-purple-800' },
    [EmotionType.SURPRISE]: { bg: 'bg-orange-200', text: 'text-orange-800' },
    [EmotionType.DISGUST]: { bg: 'bg-green-200', text: 'text-green-800' },
    [EmotionType.NEUTRAL]: { bg: 'bg-gray-200', text: 'text-gray-800' },
    [EmotionType.ANXIETY]: { bg: 'bg-pink-200', text: 'text-pink-800' },
    [EmotionType.CALM]: { bg: 'bg-indigo-200', text: 'text-indigo-800' },
    [EmotionType.EXCITEMENT]: { bg: 'bg-rose-200', text: 'text-rose-800' }
  };

  /**
   * Obtient le label d'une émotion
   */
  getEmotionLabel(emotion: EmotionType | string): string {
    return this.emotionLabels[emotion as EmotionType] || emotion;
  }

  /**
   * Obtient les classes CSS pour une émotion
   */
  getEmotionColor(emotion: EmotionType): string {
    const colors = this.emotionColors[emotion] || this.emotionColors[EmotionType.NEUTRAL];
    return `${colors.bg} ${colors.text}`;
  }

  /**
   * Obtient la couleur du sentiment
   */
  getSentimentColor(sentiment: string): string {
    switch (sentiment) {
      case 'positive':
        return 'text-green-600';
      case 'negative':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  }

  /**
   * Obtient l'icône de l'humeur basée sur le score
   */
  getMoodIcon(score: number): string {
    if (score >= 50) return 'happy';
    if (score >= 0) return 'neutral';
    if (score >= -50) return 'sad';
    return 'very-sad';
  }

  /**
   * Obtient l'icône de la série basée sur le nombre de jours
   */
  getStreakIcon(streak: number): string {
    if (streak >= 7) return 'fire';
    if (streak >= 3) return 'star';
    return 'muscle';
  }
}

