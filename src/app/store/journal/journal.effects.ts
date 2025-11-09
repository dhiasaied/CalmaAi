import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, catchError, switchMap, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import * as JournalActions from './journal.actions';
import { StorageService } from '../../services/storage.service';
import { AIService } from '../../services/ai.service';

@Injectable()
export class JournalEffects {
  
  loadEntries$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalActions.loadJournalEntries),
      switchMap(() => {
        const entries = this.storageService.getJournalEntries();
        return of(JournalActions.loadJournalEntriesSuccess({ entries }));
      }),
      catchError(error => of(JournalActions.loadJournalEntriesFailure({ error: error.message })))
    )
  );

  addEntry$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalActions.addJournalEntry),
      tap(({ entry }) => {
        this.storageService.saveJournalEntry(entry);
      }),
      map(({ entry }) => JournalActions.addJournalEntrySuccess({ entry })),
      catchError(error => of(JournalActions.addJournalEntryFailure({ error: error.message })))
    )
  );

  updateEntry$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalActions.updateJournalEntry),
      tap(({ entry }) => {
        this.storageService.saveJournalEntry(entry);
      }),
      map(({ entry }) => JournalActions.updateJournalEntrySuccess({ entry }))
    )
  );

  deleteEntry$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalActions.deleteJournalEntry),
      tap(({ id }) => {
        this.storageService.deleteJournalEntry(id);
      }),
      map(({ id }) => JournalActions.deleteJournalEntrySuccess({ id }))
    )
  );

  analyzeEntry$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalActions.analyzeEntry),
      switchMap(({ text, entryId }) =>
        this.aiService.analyzeEmotion(text).pipe(
          map(analysis => JournalActions.analyzeEntrySuccess({ entryId, analysis })),
          catchError(error => of(JournalActions.analyzeEntryFailure({ error: error.message })))
        )
      )
    )
  );

  loadStats$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JournalActions.loadJournalStats),
      switchMap(() => {
        const stats = this.storageService.getJournalStats();
        return of(JournalActions.loadJournalStatsSuccess({ stats }));
      })
    )
  );

  constructor(
    private actions$: Actions,
    private storageService: StorageService,
    private aiService: AIService
  ) {}
}

