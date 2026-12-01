import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../interfaces/user';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { LoginData } from '../interfaces/login-data';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http: HttpClient = inject<HttpClient>(HttpClient);

  public login(loginData: LoginData): Observable<User> {
    loginData.expiresInMins = 30;
    return this.http.post<User>(environment.login, loginData);
  }

}
