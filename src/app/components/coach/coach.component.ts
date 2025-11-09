import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState } from '../../store/app.state';
import { CoachMessage, Affirmation, Activity } from '../../models/coach.model';
import { EmotionType } from '../../models/emotion.model';
import { AIService } from '../../services/ai.service';
import { selectJournalEntries } from '../../store/journal/journal.selectors';
import * as JournalActions from '../../store/journal/journal.actions';

@Component({
  selector: 'app-coach',
  templateUrl: './coach.component.html',
  styleUrl: './coach.component.scss'
})
export class CoachComponent implements OnInit {
  messages: CoachMessage[] = [];
  currentAffirmation: Affirmation | null = null;
  suggestedActivities: Activity[] = [];
  userMessage: string = '';
  currentEmotion: EmotionType = EmotionType.NEUTRAL;
  entries$: Observable<any[]>;

  activities: Activity[] = [
    {
      id: '1',
      title: 'Guided Meditation',
      description: 'Take 10 minutes to relax and meditate',
      duration: 10,
      category: 'meditation',
      difficulty: 'easy'
    },
    {
      id: '2',
      title: 'Deep Breathing',
      description: 'Practice 4-7-8 breathing to calm yourself',
      duration: 5,
      category: 'breathing',
      difficulty: 'easy'
    },
    {
      id: '3',
      title: 'Mindful Walk',
      description: 'Take a 15-minute walk while being present',
      duration: 15,
      category: 'exercise',
      difficulty: 'easy'
    },
    {
      id: '4',
      title: 'Creative Journal',
      description: 'Draw or write freely about your thoughts',
      duration: 20,
      category: 'creative',
      difficulty: 'medium'
    }
  ];

  constructor(
    private store: Store<AppState>,
    private aiService: AIService
  ) {
    this.entries$ = this.store.select(selectJournalEntries);
  }

  ngOnInit(): void {
    this.store.dispatch(JournalActions.loadJournalEntries());
    this.loadInitialMessage();
    this.loadAffirmation();
    this.loadSuggestedActivities();
  }

  loadInitialMessage(): void {
    const welcomeMessage: CoachMessage = {
      id: '1',
      type: 'encouragement',
      content: 'Hello! I am your virtual coach CalmaAI. How are you feeling today? I am here to listen and guide you.',
      timestamp: new Date(),
      emotionContext: 'neutral'
    };
    this.messages.push(welcomeMessage);
  }

  loadAffirmation(): void {
    const affirmations = this.aiService.generateAffirmations(this.currentEmotion);
    if (affirmations.length > 0) {
      this.currentAffirmation = {
        id: Date.now().toString(),
        text: affirmations[0],
        category: 'daily',
        emotionType: this.currentEmotion
      };
    }
  }

  loadSuggestedActivities(): void {
    // Suggérer des activités basées sur l'émotion actuelle
    this.suggestedActivities = this.activities.slice(0, 3);
  }

  sendMessage(): void {
    if (!this.userMessage.trim()) {
      return;
    }

    // Ajouter le message de l'utilisateur
    const userMsg: CoachMessage = {
      id: Date.now().toString(),
      type: 'advice',
      content: this.userMessage,
      timestamp: new Date()
    };
    this.messages.push(userMsg);

    // Analyser l'émotion et répondre
    this.aiService.analyzeEmotion(this.userMessage).subscribe(analysis => {
      this.currentEmotion = analysis.primaryEmotion;
      
      // Générer des conseils
      const advice = this.aiService.generateAdvice(analysis);
      const coachResponse: CoachMessage = {
        id: (Date.now() + 1).toString(),
        type: 'advice',
        content: advice.join(' '),
        timestamp: new Date(),
        emotionContext: analysis.primaryEmotion
      };
      this.messages.push(coachResponse);

      // Mettre à jour l'affirmation et les activités
      this.loadAffirmation();
      this.loadSuggestedActivities();
    });

    this.userMessage = '';
  }

  getCategoryIcon(category: string): string {
    // Returns icon name for use in template
    const icons: Record<string, string> = {
      'meditation': 'meditation',
      'breathing': 'breathing',
      'exercise': 'exercise',
      'creative': 'creative',
      'social': 'social'
    };
    return icons[category] || 'star';
  }

  getDifficultyColor(difficulty: string): string {
    const colors: Record<string, string> = {
      'easy': 'text-green-600 bg-green-100',
      'medium': 'text-yellow-600 bg-yellow-100',
      'hard': 'text-red-600 bg-red-100'
    };
    return colors[difficulty] || 'text-gray-600 bg-gray-100';
  }
}
