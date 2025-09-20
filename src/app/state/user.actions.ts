import { createAction, props } from '@ngrx/store';
import { createLoadingActions } from './loading-state.reducer';
import { User } from './user';

export const userActions = {
  ...createLoadingActions<User[]>('User'),

  addUser: createAction('[User] Add User', props<{ user: User }>()),
  removeUser: createAction('[User] Remove User', props<{ id: number }>()),
};
