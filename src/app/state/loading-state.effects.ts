// loading-state.effects.ts
import { Actions, ofType } from '@ngrx/effects';
import { Observable, of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';

export function handleLoadingEffect<DataType, PayloadType = void>(
  actions: ReturnType<
    typeof import('./loading-state.reducer').createLoadingActions<
      DataType,
      PayloadType
    >
  >,
  apiCall$: Observable<DataType>
) {
  return apiCall$.pipe(
    map((data) => actions.loadSuccess({ data })),
    catchError((error) => of(actions.loadFailure({ error })))
  );
}

export function createLoadingEffect<DataType, PayloadType>(
  actions$: Actions,
  actions: ReturnType<
    typeof import('./loading-state.reducer').createLoadingActions<
      DataType,
      PayloadType
    >
  >,
  apiCall: (payload: PayloadType | undefined) => Observable<DataType>
) {
  return actions$.pipe(
    ofType(actions.load),
    switchMap(({ payload }) => handleLoadingEffect(actions, apiCall(payload)))
  );
}

// export function createLoadingEffect<DataType, PayloadType>(
//   actions$: Actions,
//   actions: ReturnType<
//     typeof import('./loading-state.reducer').createLoadingActions<
//       DataType,
//       PayloadType
//     >
//   >,
//   apiCall: (payload: PayloadType) => Observable<DataType>
// ) {
//   return actions$.pipe(
//     ofType(actions.load),
//     switchMap(({ payload }) => handleLoadingEffect(actions, apiCall(payload)))
//   );
// }
