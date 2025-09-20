// user.effects.ts
import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { switchMap } from 'rxjs';
import { UserService } from '../user.service';
import {
  createLoadingEffect,
  handleLoadingEffect,
} from './loading-state.effects';
import { userActions } from './user.actions';

export const loadUsersEffect = createEffect(
  (actions$ = inject(Actions), userService = inject(UserService)) =>
    createLoadingEffect(actions$, userActions, () => userService.getUsers()),
  { functional: true }
);

export const addUserEffect = createEffect(
  (actions$ = inject(Actions), userService = inject(UserService)) =>
    actions$.pipe(
      ofType(userActions.addUser),
      switchMap(({ user }) =>
        handleLoadingEffect(userActions, userService.addUser(user))
      )
    ),
  { functional: true }
);
