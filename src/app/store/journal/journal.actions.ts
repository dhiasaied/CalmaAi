import { createAction, props } from '@ngrx/store';
import { JournalEntry, JournalStats } from '../../models/journal.model';
import { EmotionAnalysis } from '../../models/emotion.model';

export const loadJournalEntries = createAction('[Journal] Load Entries');
export const loadJournalEntriesSuccess = createAction(
  '[Journal] Load Entries Success',
  props<{ entries: JournalEntry[] }>()
);
export const loadJournalEntriesFailure = createAction(
  '[Journal] Load Entries Failure',
  props<{ error: string }>()
);

export const addJournalEntry = createAction(
  '[Journal] Add Entry',
  props<{ entry: JournalEntry }>()
);
export const addJournalEntrySuccess = createAction(
  '[Journal] Add Entry Success',
  props<{ entry: JournalEntry }>()
);
export const addJournalEntryFailure = createAction(
  '[Journal] Add Entry Failure',
  props<{ error: string }>()
);

export const updateJournalEntry = createAction(
  '[Journal] Update Entry',
  props<{ entry: JournalEntry }>()
);
export const updateJournalEntrySuccess = createAction(
  '[Journal] Update Entry Success',
  props<{ entry: JournalEntry }>()
);

export const deleteJournalEntry = createAction(
  '[Journal] Delete Entry',
  props<{ id: string }>()
);
export const deleteJournalEntrySuccess = createAction(
  '[Journal] Delete Entry Success',
  props<{ id: string }>()
);

export const analyzeEntry = createAction(
  '[Journal] Analyze Entry',
  props<{ text: string; entryId: string }>()
);
export const analyzeEntrySuccess = createAction(
  '[Journal] Analyze Entry Success',
  props<{ entryId: string; analysis: EmotionAnalysis }>()
);
export const analyzeEntryFailure = createAction(
  '[Journal] Analyze Entry Failure',
  props<{ error: string }>()
);

export const loadJournalStats = createAction('[Journal] Load Stats');
export const loadJournalStatsSuccess = createAction(
  '[Journal] Load Stats Success',
  props<{ stats: JournalStats }>()
);

export const setCurrentEntry = createAction(
  '[Journal] Set Current Entry',
  props<{ entry: JournalEntry | null }>()
);

