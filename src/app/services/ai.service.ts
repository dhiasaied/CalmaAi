import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { EmotionAnalysis, EmotionType } from '../models/emotion.model';

@Injectable({
  providedIn: 'root'
})
export class AIService {
  
  /**
   * Analyse le sentiment et les émotions d'un texte
   * Dans une vraie application, cela appellerait une API d'IA (OpenAI, AWS Comprehend, etc.)
   */
  analyzeEmotion(text: string): Observable<EmotionAnalysis> {
    // Simulation d'analyse d'émotion basée sur des mots-clés
    // En production, utilisez une vraie API d'IA
    const emotionsData = this.detectEmotions(text);
    const sentiment = this.analyzeSentiment(text);
    const score = this.calculateScore(text);
    const keywords = this.extractKeywords(text);

    // Ajouter le timestamp à chaque émotion
    const emotions = emotionsData.map(emotion => ({
      ...emotion,
      timestamp: new Date()
    }));

    const analysis: EmotionAnalysis = {
      primaryEmotion: emotions[0]?.type || EmotionType.NEUTRAL,
      emotions: emotions,
      sentiment: sentiment,
      score: score,
      keywords: keywords
    };

    // Simuler un délai d'API
    return of(analysis).pipe(delay(1000));
  }

  /**
   * Détecte les émotions dans le texte
   */
  private detectEmotions(text: string): Array<{ type: EmotionType; intensity: number }> {
    const lowerText = text.toLowerCase();
    const emotions: Array<{ type: EmotionType; intensity: number }> = [];

    // Mots-clés pour chaque émotion
    const emotionKeywords: Record<EmotionType, string[]> = {
      [EmotionType.JOY]: ['heureux', 'joyeux', 'content', 'réjoui', 'satisfait', 'bien', 'génial', 'merveilleux'],
      [EmotionType.SADNESS]: ['triste', 'malheureux', 'déprimé', 'mélancolique', 'pleurer', 'désolé'],
      [EmotionType.ANGER]: ['en colère', 'fâché', 'furieux', 'irrité', 'agacé', 'frustré'],
      [EmotionType.FEAR]: ['peur', 'effrayé', 'anxieux', 'inquiet', 'paniqué', 'terrifié'],
      [EmotionType.SURPRISE]: ['surpris', 'étonné', 'choqué', 'stupéfait'],
      [EmotionType.DISGUST]: ['dégoûté', 'répugné', 'écœuré'],
      [EmotionType.ANXIETY]: ['anxieux', 'stressé', 'inquiet', 'nerveux', 'tendu'],
      [EmotionType.CALM]: ['calme', 'paisible', 'serein', 'détendu', 'zen'],
      [EmotionType.EXCITEMENT]: ['excité', 'enthousiaste', 'énervé', 'passionné'],
      [EmotionType.NEUTRAL]: []
    };

    for (const [emotion, keywords] of Object.entries(emotionKeywords)) {
      const matches = keywords.filter(keyword => lowerText.includes(keyword));
      if (matches.length > 0) {
        const intensity = Math.min(100, matches.length * 20 + Math.random() * 20);
        emotions.push({
          type: emotion as EmotionType,
          intensity: Math.round(intensity)
        });
      }
    }

    // Trier par intensité décroissante
    emotions.sort((a, b) => b.intensity - a.intensity);

    // Si aucune émotion détectée, retourner neutre
    if (emotions.length === 0) {
      emotions.push({
        type: EmotionType.NEUTRAL,
        intensity: 50
      });
    }

    return emotions;
  }

  /**
   * Analyse le sentiment général (positif, neutre, négatif)
   */
  private analyzeSentiment(text: string): 'positive' | 'neutral' | 'negative' {
    const lowerText = text.toLowerCase();
    
    const positiveWords = ['bien', 'bon', 'super', 'génial', 'excellent', 'merveilleux', 'heureux', 'content'];
    const negativeWords = ['mal', 'mauvais', 'triste', 'déprimé', 'en colère', 'frustré', 'désolé'];

    const positiveCount = positiveWords.filter(word => lowerText.includes(word)).length;
    const negativeCount = negativeWords.filter(word => lowerText.includes(word)).length;

    if (positiveCount > negativeCount) {
      return 'positive';
    } else if (negativeCount > positiveCount) {
      return 'negative';
    } else {
      return 'neutral';
    }
  }

  /**
   * Calcule un score émotionnel de -100 à 100
   */
  private calculateScore(text: string): number {
    const sentiment = this.analyzeSentiment(text);
    const emotions = this.detectEmotions(text);

    let score = 0;
    if (sentiment === 'positive') score += 40;
    if (sentiment === 'negative') score -= 40;

    emotions.forEach(emotion => {
      switch (emotion.type) {
        case EmotionType.JOY:
        case EmotionType.CALM:
        case EmotionType.EXCITEMENT:
          score += emotion.intensity * 0.3;
          break;
        case EmotionType.SADNESS:
        case EmotionType.ANGER:
        case EmotionType.FEAR:
        case EmotionType.ANXIETY:
          score -= emotion.intensity * 0.3;
          break;
      }
    });

    return Math.max(-100, Math.min(100, Math.round(score)));
  }

  /**
   * Extrait les mots-clés du texte
   */
  private extractKeywords(text: string): string[] {
    // Extraction simple basée sur des mots fréquents
    // En production, utilisez une vraie extraction de mots-clés
    const words = text.toLowerCase().split(/\s+/);
    const stopWords = ['le', 'la', 'les', 'un', 'une', 'des', 'de', 'du', 'et', 'ou', 'à', 'pour', 'avec', 'sur', 'dans'];
    const keywords = words
      .filter(word => word.length > 3 && !stopWords.includes(word))
      .slice(0, 5);
    
    return [...new Set(keywords)]; // Supprimer les doublons
  }

  /**
   * Génère des conseils personnalisés basés sur l'analyse émotionnelle
   */
  generateAdvice(analysis: EmotionAnalysis): string[] {
    const advice: string[] = [];

    switch (analysis.primaryEmotion) {
      case EmotionType.SADNESS:
        advice.push('Prenez quelques minutes pour faire une activité que vous aimez');
        advice.push('Parlez à un proche ou écrivez vos pensées');
        advice.push('Essayez une séance de méditation guidée');
        break;
      case EmotionType.ANGER:
        advice.push('Prenez de grandes respirations profondes');
        advice.push('Allez faire une promenade pour vous calmer');
        advice.push('Essayez des techniques de relaxation');
        break;
      case EmotionType.ANXIETY:
      case EmotionType.FEAR:
        advice.push('Pratiquez la respiration profonde');
        advice.push('Concentrez-vous sur le moment présent');
        advice.push('Essayez une activité apaisante comme le yoga');
        break;
      case EmotionType.JOY:
      case EmotionType.EXCITEMENT:
        advice.push('Profitez de ce moment positif !');
        advice.push('Partagez votre joie avec vos proches');
        advice.push('Notez ce qui vous rend heureux');
        break;
      default:
        advice.push('Continuez à prendre soin de vous');
        advice.push('Prenez le temps de réfléchir à vos émotions');
    }

    return advice;
  }

  /**
   * Génère des affirmations positives
   */
  generateAffirmations(emotionType: EmotionType): string[] {
    const affirmations: Record<EmotionType, string[]> = {
      [EmotionType.JOY]: [
        'Je mérite d\'être heureux',
        'La joie est présente dans ma vie',
        'Je choisis de voir le positif'
      ],
      [EmotionType.SADNESS]: [
        'Mes émotions sont valides',
        'Je peux surmonter les moments difficiles',
        'Demain est un nouveau jour'
      ],
      [EmotionType.ANGER]: [
        'Je peux gérer mes émotions avec calme',
        'Je choisis la paix intérieure',
        'Je respire et je me détends'
      ],
      [EmotionType.FEAR]: [
        'Je suis courageux',
        'Je peux faire face à mes peurs',
        'Je suis en sécurité'
      ],
      [EmotionType.ANXIETY]: [
        'Je respire et je me détends',
        'Tout va bien se passer',
        'Je contrôle ce que je peux contrôler'
      ],
      [EmotionType.CALM]: [
        'Je suis en paix avec moi-même',
        'Je respire la sérénité',
        'Je suis présent dans le moment'
      ],
      [EmotionType.EXCITEMENT]: [
        'Je suis enthousiaste pour l\'avenir',
        'De belles choses m\'attendent',
        'Je célèbre ce moment'
      ],
      [EmotionType.SURPRISE]: [
        'Je m\'adapte aux changements',
        'Je reste ouvert aux nouvelles expériences'
      ],
      [EmotionType.DISGUST]: [
        'Je peux créer des changements positifs',
        'Je choisis ce qui est bon pour moi'
      ],
      [EmotionType.NEUTRAL]: [
        'Je suis présent dans le moment',
        'Je prends soin de moi',
        'Je suis reconnaissant'
      ]
    };

    return affirmations[emotionType] || affirmations[EmotionType.NEUTRAL];
  }
}

