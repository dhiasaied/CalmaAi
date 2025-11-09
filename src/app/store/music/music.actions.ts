import { createAction, props } from '@ngrx/store';
import { MusicTrack } from '../../models/music.model';

export const playTrack = createAction(
  '[Music] Play Track',
  props<{ track: MusicTrack }>()
);

export const pauseTrack = createAction('[Music] Pause Track');
export const resumeTrack = createAction('[Music] Resume Track');
export const stopTrack = createAction('[Music] Stop Track');

export const setVolume = createAction(
  '[Music] Set Volume',
  props<{ volume: number }>()
);

