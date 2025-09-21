// loading-state.reducer.ts
import { createAction, createReducer, on, props } from '@ngrx/store';
import { LoadingState, createInitialLoadingState } from './loading-state.model';

export function createLoadingActions<DataType, PayloadType = void>(
  featureName: string
) {
  return {
    load: createAction(
      `[${featureName}] Load`,
      props<{ payload?: PayloadType }>()
    ),
    loadSuccess: createAction(
      `[${featureName}] Load Success`,
      props<{ data: DataType }>()
    ),
    loadFailure: createAction(
      `[${featureName}] Load Failure`,
      props<{ error: any }>()
    ),
  };
}

export function createLoadingReducer<DataType>(
  featureName: string,
  initialData: DataType | null = null
) {
  const actions = createLoadingActions<DataType>(featureName);
  const initialState: LoadingState<DataType> = {
    ...createInitialLoadingState<DataType>(),
    data: initialData,
  };

  return {
    actions,
    reducer: createReducer(
      initialState,
      on(actions.load, (state) => ({ ...state, isLoading: true })),
      on(actions.loadSuccess, (state, { data }) => ({
        ...state,
        data,
        isLoading: false,
        error: null,
      })),
      on(actions.loadFailure, (state, { error }) => ({
        ...state,
        data: null,
        isLoading: false,
        error,
      }))
    ),
  };
}
