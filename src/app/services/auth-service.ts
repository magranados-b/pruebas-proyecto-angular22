import { inject, Service, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../interfaces/user';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { LoginData } from '../interfaces/login-data';

@Service()
export class AuthService {
  private readonly http: HttpClient = inject<HttpClient>(HttpClient);
  public isConnected = signal<boolean>(false);
  public messages = signal<string[]>([]);
  private socket: WebSocket | null = null;

  public connect(): void {
    this.socket = new WebSocket('wss://echo.websocket.org');

    this.socket.onopen = (): void => {
      this.isConnected.set(true);
      console.log('Conexión establecida');
    };

    this.socket.onmessage = (event: MessageEvent): void => {
      this.messages.update((messages: string[]) => [...messages, event.data as string]);
    };

    this.socket.onerror = (): void => {
      console.error('Error en WebSocket');
    };

    this.socket.onclose = (): void => {
      this.isConnected.set(false);
      console.log('Conexión cerrada');
    };
  }

  public sendMessage(message: string): void {
    if (this.socket?.readyState === WebSocket.OPEN) {
      this.socket.send(message);
    }
  }

  public disconnect(): void {
    this.socket?.close();
    this.socket = null;
  }

  public login(loginData: LoginData): Observable<User> {
    loginData.expiresInMins = 30;
    return this.http.post<User>(environment.login, loginData);
  }
}
