// users.reducer.ts
import { createFeature, createReducer, on } from '@ngrx/store';
import { createLoadingReducer } from './loading-state.reducer';
import { User } from './user';
import { userActions } from './user.actions';

const { reducer: baseReducer } = createLoadingReducer<User[]>('User');

// ✅ Extend base reducer
const extendedReducer = createReducer(
  baseReducer(undefined, { type: '@@INIT' }), // pass initial state from base reducer
  on(userActions.addUser, (state, { user }) => ({
    ...state,
    data: state.data ? [...state.data, user] : [user],
  })),
  on(userActions.removeUser, (state, { id }) => ({
    ...state,
    data: state.data ? state.data.filter((u) => u.id !== id) : [],
  }))
);

export const userFeature = createFeature({
  name: 'users',
  reducer: extendedReducer,
});
