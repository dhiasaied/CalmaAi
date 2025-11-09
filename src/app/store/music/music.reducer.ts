import { createReducer, on } from '@ngrx/store';
import { MusicState } from '../app.state';
import * as MusicActions from './music.actions';

export const initialState: MusicState = {
  currentTrack: null,
  isPlaying: false,
  volume: 50,
  loading: false,
  error: null
};

export const musicReducer = createReducer(
  initialState,
  on(MusicActions.playTrack, (state, { track }) => ({
    ...state,
    currentTrack: track,
    isPlaying: true,
    loading: false,
    error: null
  })),
  on(MusicActions.pauseTrack, (state) => ({
    ...state,
    isPlaying: false
  })),
  on(MusicActions.resumeTrack, (state) => ({
    ...state,
    isPlaying: true
  })),
  on(MusicActions.stopTrack, (state) => ({
    ...state,
    isPlaying: false,
    currentTrack: null
  })),
  on(MusicActions.setVolume, (state, { volume }) => ({
    ...state,
    volume
  }))
);

