
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticated = new BehaviorSubject<boolean>(false);

  get isAuthenticated$(): Observable<boolean> {
    return this.isAuthenticated.asObservable();
  }

  login(username: string, password: string): Observable<boolean> {
    // Simulate API call with delay
    return of(username === 'user' && password === 'pass').pipe(
      delay(1000), // Mock network delay
      tap(success => {
        if (success) {
          this.isAuthenticated.next(true);
        }
      })
    );
  }

  logout(): void {
    this.isAuthenticated.next(false);
  }
}
