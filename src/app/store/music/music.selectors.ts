import { createFeatureSelector, createSelector } from '@ngrx/store';
import { MusicState } from '../app.state';

export const selectMusicState = createFeatureSelector<MusicState>('music');

export const selectCurrentTrack = createSelector(
  selectMusicState,
  (state: MusicState) => state.currentTrack
);

export const selectIsPlaying = createSelector(
  selectMusicState,
  (state: MusicState) => state.isPlaying
);

export const selectVolume = createSelector(
  selectMusicState,
  (state: MusicState) => state.volume
);

