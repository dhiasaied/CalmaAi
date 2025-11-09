import { createFeatureSelector, createSelector } from '@ngrx/store';
import { JournalState } from '../app.state';

export const selectJournalState = createFeatureSelector<JournalState>('journal');

export const selectJournalEntries = createSelector(
  selectJournalState,
  (state: JournalState) => state.entries
);

export const selectCurrentEntry = createSelector(
  selectJournalState,
  (state: JournalState) => state.currentEntry
);

export const selectJournalStats = createSelector(
  selectJournalState,
  (state: JournalState) => state.stats
);

export const selectJournalLoading = createSelector(
  selectJournalState,
  (state: JournalState) => state.loading
);

export const selectJournalError = createSelector(
  selectJournalState,
  (state: JournalState) => state.error
);

