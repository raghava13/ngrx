// loading-state.effects.ts
import { Actions, ofType } from '@ngrx/effects';
import { Observable, of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';

export function handleLoadingEffect<DataType>(
  actions: ReturnType<
    typeof import('./loading-state.reducer').createLoadingActions<DataType>
  >,
  apiCall$: Observable<DataType>
) {
  return apiCall$.pipe(
    map((data) => actions.loadSuccess({ data })),
    catchError((error) => of(actions.loadFailure({ error })))
  );
}

export function createLoadingEffect<DataType>(
  actions$: Actions,
  actions: ReturnType<
    typeof import('./loading-state.reducer').createLoadingActions<DataType>
  >,
  apiCall: () => Observable<DataType>
) {
  return actions$.pipe(
    ofType(actions.load),
    switchMap(() => handleLoadingEffect(actions, apiCall()))
  );
}
