import { Injectable } from '@angular/core';
import { JournalEntry, JournalStats } from '../models/journal.model';
import { User, UserPreferences } from '../models/user.model';
import { Observable, of } from 'rxjs';
import { APP_CONSTANTS } from '../constants/app.constants';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly JOURNAL_KEY = APP_CONSTANTS.STORAGE_KEYS.JOURNAL;
  private readonly USER_KEY = APP_CONSTANTS.STORAGE_KEYS.USER;
  private readonly PREFERENCES_KEY = APP_CONSTANTS.STORAGE_KEYS.PREFERENCES;

  /**
   * Sauvegarde une entrée de journal
   */
  saveJournalEntry(entry: JournalEntry): void {
    const entries = this.getJournalEntries();
    const index = entries.findIndex(e => e.id === entry.id);
    
    if (index >= 0) {
      entries[index] = entry;
    } else {
      entries.push(entry);
    }
    
    localStorage.setItem(this.JOURNAL_KEY, JSON.stringify(entries));
  }

  /**
   * Obtient toutes les entrées de journal
   */
  getJournalEntries(): JournalEntry[] {
    const data = localStorage.getItem(this.JOURNAL_KEY);
    if (data) {
      const entries = JSON.parse(data);
      // Convertir les dates string en objets Date
      return entries.map((entry: any) => ({
        ...entry,
        date: new Date(entry.date),
        createdAt: new Date(entry.createdAt),
        updatedAt: new Date(entry.updatedAt)
      }));
    }
    return [];
  }

  /**
   * Obtient une entrée de journal par ID
   */
  getJournalEntry(id: string): JournalEntry | null {
    const entries = this.getJournalEntries();
    return entries.find(e => e.id === id) || null;
  }

  /**
   * Supprime une entrée de journal
   */
  deleteJournalEntry(id: string): void {
    const entries = this.getJournalEntries();
    const filtered = entries.filter(e => e.id !== id);
    localStorage.setItem(this.JOURNAL_KEY, JSON.stringify(filtered));
  }

  /**
   * Obtient les statistiques du journal
   */
  getJournalStats(): JournalStats {
    const entries = this.getJournalEntries();
    const now = new Date();
    const weekAgo = new Date(now.getTime() - APP_CONSTANTS.TIME_PERIODS.WEEK_DAYS * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(now.getTime() - APP_CONSTANTS.TIME_PERIODS.MONTH_DAYS * 24 * 60 * 60 * 1000);

    const entriesThisWeek = entries.filter(e => e.date >= weekAgo);
    const entriesThisMonth = entries.filter(e => e.date >= monthAgo);

    // Calculer l'humeur moyenne
    let totalScore = 0;
    let countWithScore = 0;
    entries.forEach(entry => {
      if (entry.emotionAnalysis?.score !== undefined) {
        totalScore += entry.emotionAnalysis.score;
        countWithScore++;
      }
    });
    const averageMood = countWithScore > 0 ? totalScore / countWithScore : 0;

    // Trouver l'émotion la plus commune
    const emotionCounts: Record<string, number> = {};
    entries.forEach(entry => {
      if (entry.emotionAnalysis?.primaryEmotion) {
        const emotion = entry.emotionAnalysis.primaryEmotion;
        emotionCounts[emotion] = (emotionCounts[emotion] || 0) + 1;
      }
    });
    const mostCommonEmotion = Object.keys(emotionCounts).reduce((a, b) => 
      emotionCounts[a] > emotionCounts[b] ? a : b, 'neutral'
    );

    // Calculer la série (jours consécutifs avec des entrées)
    const sortedEntries = [...entries].sort((a, b) => 
      b.date.getTime() - a.date.getTime()
    );
    let streak = 0;
    let currentDate = new Date(now);
    currentDate.setHours(0, 0, 0, 0);
    
    for (const entry of sortedEntries) {
      const entryDate = new Date(entry.date);
      entryDate.setHours(0, 0, 0, 0);
      
      if (entryDate.getTime() === currentDate.getTime()) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else if (entryDate.getTime() < currentDate.getTime()) {
        break;
      }
    }

    return {
      totalEntries: entries.length,
      entriesThisWeek: entriesThisWeek.length,
      entriesThisMonth: entriesThisMonth.length,
      averageMood: Math.round(averageMood),
      mostCommonEmotion: mostCommonEmotion,
      streak: streak
    };
  }

  /**
   * Sauvegarde les préférences utilisateur
   */
  savePreferences(preferences: UserPreferences): void {
    localStorage.setItem(this.PREFERENCES_KEY, JSON.stringify(preferences));
  }

  /**
   * Obtient les préférences utilisateur
   */
  getPreferences(): UserPreferences {
    const data = localStorage.getItem(this.PREFERENCES_KEY);
    if (data) {
      return JSON.parse(data);
    }
    // Préférences par défaut
    return APP_CONSTANTS.DEFAULT_PREFERENCES;
  }

  /**
   * Sauvegarde les données utilisateur
   */
  saveUser(user: User): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  /**
   * Obtient les données utilisateur
   */
  getUser(): User | null {
    const data = localStorage.getItem(this.USER_KEY);
    if (data) {
      const user = JSON.parse(data);
      return {
        ...user,
        createdAt: new Date(user.createdAt)
      };
    }
    return null;
  }

  /**
   * Efface toutes les données
   */
  clearAll(): void {
    localStorage.removeItem(this.JOURNAL_KEY);
    localStorage.removeItem(this.USER_KEY);
    localStorage.removeItem(this.PREFERENCES_KEY);
  }
}

