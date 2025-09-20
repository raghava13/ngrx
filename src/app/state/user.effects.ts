// user.effects.ts
import { inject } from '@angular/core';
import { Actions, createEffect } from '@ngrx/effects';
import { UserService } from '../user.service';
import { createLoadingEffect } from './loading-state.effects';
import { userActions } from './user.actions';

export const loadUsersEffect = createEffect(
  (actions$ = inject(Actions), userService = inject(UserService)) =>
    createLoadingEffect(actions$, userActions, () => userService.getUsers()),
  { functional: true }
);
