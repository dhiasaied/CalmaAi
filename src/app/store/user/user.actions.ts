import { createAction, props } from '@ngrx/store';
import { User, UserPreferences } from '../../models/user.model';

export const loadUser = createAction('[User] Load User');
export const loadUserSuccess = createAction(
  '[User] Load User Success',
  props<{ user: User | null }>()
);
export const loadUserFailure = createAction(
  '[User] Load User Failure',
  props<{ error: string }>()
);

export const updatePreferences = createAction(
  '[User] Update Preferences',
  props<{ preferences: Partial<UserPreferences> }>()
);

