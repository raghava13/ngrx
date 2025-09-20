import { createAction } from '@ngrx/store';
import { createLoadingActions } from './loading-state.reducer';
import { User } from './user';

export const userActions = createLoadingActions<User[]>('User');

export const sampleAction = createAction('[User] Sample Action');
