import { createReducer, on } from '@ngrx/store';
import { JournalState } from '../app.state';
import * as JournalActions from './journal.actions';

export const initialState: JournalState = {
  entries: [],
  currentEntry: null,
  stats: null,
  loading: false,
  error: null
};

export const journalReducer = createReducer(
  initialState,
  on(JournalActions.loadJournalEntries, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(JournalActions.loadJournalEntriesSuccess, (state, { entries }) => ({
    ...state,
    entries,
    loading: false,
    error: null
  })),
  on(JournalActions.loadJournalEntriesFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  on(JournalActions.addJournalEntry, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(JournalActions.addJournalEntrySuccess, (state, { entry }) => ({
    ...state,
    entries: [...state.entries, entry],
    loading: false,
    error: null
  })),
  on(JournalActions.addJournalEntryFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  on(JournalActions.updateJournalEntrySuccess, (state, { entry }) => ({
    ...state,
    entries: state.entries.map(e => e.id === entry.id ? entry : e),
    currentEntry: state.currentEntry?.id === entry.id ? entry : state.currentEntry
  })),
  on(JournalActions.deleteJournalEntrySuccess, (state, { id }) => ({
    ...state,
    entries: state.entries.filter(e => e.id !== id),
    currentEntry: state.currentEntry?.id === id ? null : state.currentEntry
  })),
  on(JournalActions.analyzeEntry, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(JournalActions.analyzeEntrySuccess, (state, { entryId, analysis }) => ({
    ...state,
    entries: state.entries.map(entry => 
      entry.id === entryId 
        ? { ...entry, emotionAnalysis: analysis, updatedAt: new Date() }
        : entry
    ),
    currentEntry: state.currentEntry?.id === entryId
      ? { ...state.currentEntry, emotionAnalysis: analysis, updatedAt: new Date() }
      : state.currentEntry,
    loading: false,
    error: null
  })),
  on(JournalActions.analyzeEntryFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  on(JournalActions.loadJournalStatsSuccess, (state, { stats }) => ({
    ...state,
    stats
  })),
  on(JournalActions.setCurrentEntry, (state, { entry }) => ({
    ...state,
    currentEntry: entry
  }))
);

