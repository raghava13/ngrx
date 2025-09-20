// loading-state.model.ts
export interface LoadingState<T> {
  data: T | null;
  isLoading: boolean;
  error: any;
}

export const createInitialLoadingState = <T>(): LoadingState<T> => ({
  data: null,
  isLoading: false,
  error: null,
});
