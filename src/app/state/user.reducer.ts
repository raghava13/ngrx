import { createFeature } from '@ngrx/store';
import { createLoadingReducer } from './loading-state.reducer';
import { User } from './user';

const { reducer } = createLoadingReducer<User[]>('User', []);

export const userFeature = createFeature({
  name: 'users',
  reducer,
});
