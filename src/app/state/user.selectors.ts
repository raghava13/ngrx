// user.selectors.ts
import { createSelector } from '@ngrx/store';
import { userFeature } from './user.reducer';

export const selectUsersState = userFeature.selectUsersState;
export const selectUsers = userFeature.selectUsersState; // contains data + isLoading
export const selectUserList = createSelector(selectUsers, state => state.data);
export const selectUserLoading = createSelector(selectUsers, state => state.isLoading);
