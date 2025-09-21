import {
  Action,
  ActionReducer,
  createFeature,
  createReducer,
  on,
} from '@ngrx/store';
import { LoadingState } from './loading-state.model';
import { createLoadingReducer } from './loading-state.reducer';
import { User } from './user';
import { userActions } from './user.actions';

const { reducer: baseReducer } = createLoadingReducer<User[]>('User');

function mergeReducers<TState>(
  ...reducers: ActionReducer<TState, Action>[]
): ActionReducer<TState, Action> {
  const mergedReducers = (
    state: TState | undefined,
    action: Action
  ): TState => {
    if (reducers.length === 0) {
      throw new Error('At least one reducer was expected');
    }
    const newState = reducers.reduce((initialState, reducer) => {
      const intermediaryState = reducer(initialState, action);
      return intermediaryState;
    }, state);

    return newState as TState;
  };
  return mergedReducers;
}

const initialState: LoadingState<User[]> = {
  data: null,
  isLoading: false,
  error: null,
};

const extendedReducer = createReducer(
  initialState,
  on(userActions.addUser, (state, { user }) => ({
    ...state,
    data: state.data ? [...state.data, user] : [user],
  })),
  on(userActions.removeUser, (state, { id }) => ({
    ...state,
    data: state.data ? state.data.filter((u) => u.id !== id) : [],
  }))
);

const mergedReducers = mergeReducers<LoadingState<User[]>>(
  baseReducer,
  extendedReducer
);

export const userFeature = createFeature({
  name: 'users',
  reducer: mergedReducers,
});
