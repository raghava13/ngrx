import { Injectable } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { User } from './state/user';

@Injectable({ providedIn: 'root' })
export class UserService {
  getUsers(): Observable<User[]> {
    return of([
      { id: 1, name: 'Raghava' },
      { id: 2, name: 'Saket' },
    ]).pipe(delay(2000));
  }

  addUser(user: User): Observable<User[]> {
    return of([user]);
  }
}
