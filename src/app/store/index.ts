import { ActionReducerMap } from '@ngrx/store';
import { AppState } from './app.state';
import { journalReducer } from './journal/journal.reducer';
import { userReducer } from './user/user.reducer';
import { musicReducer } from './music/music.reducer';

export const reducers: ActionReducerMap<AppState> = {
  journal: journalReducer,
  user: userReducer,
  music: musicReducer
};

export * from './app.state';
export * from './journal/journal.actions';
export * from './journal/journal.effects';
export * from './user/user.actions';
export * from './music/music.actions';

