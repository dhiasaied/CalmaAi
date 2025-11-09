import { Component, OnInit, OnDestroy } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, Subject } from 'rxjs';
import { takeUntil, tap } from 'rxjs/operators';
import { AppState } from '../../store/app.state';
import { JournalEntry } from '../../models/journal.model';
import { EmotionType } from '../../models/emotion.model';
import * as JournalActions from '../../store/journal/journal.actions';
import { selectJournalEntries, selectCurrentEntry, selectJournalLoading } from '../../store/journal/journal.selectors';
import { EmotionUtilsService } from '../../services/emotion-utils.service';
import { APP_CONSTANTS } from '../../constants/app.constants';

@Component({
  selector: 'app-journal',
  templateUrl: './journal.component.html',
  styleUrl: './journal.component.scss'
})
export class JournalComponent implements OnInit, OnDestroy {
  entries$: Observable<JournalEntry[]>;
  currentEntry$: Observable<JournalEntry | null>;
  loading$: Observable<boolean>;
  private destroy$ = new Subject<void>();
  
  newEntryContent: string = '';
  selectedDate: Date = new Date();
  showAnalysis: boolean = false;
  analyzing: boolean = false;

  emotionTypes = EmotionType;

  constructor(
    private store: Store<AppState>,
    public emotionUtils: EmotionUtilsService
  ) {
    this.entries$ = this.store.select(selectJournalEntries);
    this.currentEntry$ = this.store.select(selectCurrentEntry);
    this.loading$ = this.store.select(selectJournalLoading);
  }

  ngOnInit(): void {
    this.store.dispatch(JournalActions.loadJournalEntries());
  }

  saveEntry(): void {
    if (!this.newEntryContent.trim()) {
      return;
    }

    const entry: JournalEntry = {
      id: this.generateId(),
      date: this.selectedDate,
      content: this.newEntryContent,
      tags: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.store.dispatch(JournalActions.addJournalEntry({ entry }));
    
    // Analyser l'émotion après l'ajout
    this.analyzeEntry(entry.id);
    
    this.newEntryContent = '';
    this.showAnalysis = false;
  }

  analyzeEntry(entryId: string): void {
    this.entries$
      .pipe(
        takeUntil(this.destroy$),
        tap(entries => {
          const entry = entries.find(e => e.id === entryId);
          if (entry && entry.content) {
            this.analyzing = true;
            this.store.dispatch(JournalActions.analyzeEntry({ 
              text: entry.content, 
              entryId: entryId 
            }));
            
            // L'analyse sera mise à jour via les effects
            setTimeout(() => {
              this.analyzing = false;
            }, APP_CONSTANTS.ANALYSIS.DELAY);
          }
        })
      )
      .subscribe();
  }

  deleteEntry(id: string): void {
    if (confirm('Are you sure you want to delete this entry?')) {
      this.store.dispatch(JournalActions.deleteJournalEntry({ id }));
    }
  }

  viewEntry(entry: JournalEntry): void {
    this.store.dispatch(JournalActions.setCurrentEntry({ entry }));
    this.showAnalysis = true;
  }

  getEmotionColor(emotion: EmotionType): string {
    return this.emotionUtils.getEmotionColor(emotion);
  }

  getSentimentColor(sentiment: string): string {
    return this.emotionUtils.getSentimentColor(sentiment);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
