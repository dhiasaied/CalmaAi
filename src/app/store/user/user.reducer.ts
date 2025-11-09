import { createReducer, on } from '@ngrx/store';
import { UserState } from '../app.state';
import * as UserActions from './user.actions';

export const initialState: UserState = {
  user: null,
  preferences: {
    theme: 'light',
    musicEnabled: true,
    musicVolume: 50,
    notificationsEnabled: true,
    language: 'fr'
  },
  loading: false,
  error: null
};

export const userReducer = createReducer(
  initialState,
  on(UserActions.loadUser, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(UserActions.loadUserSuccess, (state, { user }) => ({
    ...state,
    user,
    loading: false,
    error: null
  })),
  on(UserActions.loadUserFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  on(UserActions.updatePreferences, (state, { preferences }) => ({
    ...state,
    preferences: { ...state.preferences, ...preferences }
  }))
);

