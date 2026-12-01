import { Injectable } from '@angular/core';
import { User } from '../interfaces/user';

@Injectable({
  providedIn: 'root',
})
export class DataManagerService {

  public setSessionStorageTheme(checked: boolean): void {
    sessionStorage.setItem('theme', checked ? 'dark' : 'light');
  }

  public getSessionStorageTheme(): string | null {
    const theme: string | null = sessionStorage.getItem('theme');
    return theme;
  }

  public deleteSessionStorageTheme(): void {
    sessionStorage.removeItem('theme');
  }

  public setSessionStorageUser(user: User): void {
    sessionStorage.setItem('user', JSON.stringify(user));
  }

  public getSessionStorageUser(): User | null {
    const user: string | null = sessionStorage.getItem('user');

    if (user) {
      return JSON.parse(user);
    }

    return null;

  }

  public deleteSessionStorageUser(): void {
    sessionStorage.removeItem('user');
  }

}
