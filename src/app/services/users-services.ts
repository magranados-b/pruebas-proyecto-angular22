import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User, Users } from '../interfaces/users';
import { environment } from '../../environments/environment';
import { UserForm } from '../interfaces/user-form';
import { DeleteUser } from '../interfaces/delete-user';

@Injectable({
  providedIn: 'root',
})
export class UsersServices {
  private http: HttpClient = inject<HttpClient>(HttpClient);

  public getUsers(limit = 5, skip = 0, sortBy?: string, order?: string): Observable<Users> {

    let params = new HttpParams()
      .set('limit', limit)
      .set('skip', skip)
      .set('select', 'id,firstName,lastName,age,gender,role,username,image');

    if (sortBy && order) {
      params = params
        .set('sortBy', sortBy)
        .set('order', order);
    }

    return this.http.get<Users>(environment.users, { params });
  }

  public getUsersByFilters(limit = 5, skip = 0, gender?: string, firstname?: string): Observable<Users> {
    let params = new HttpParams();

    if (gender) {
      params = params
        .set('key', 'gender')
        .set('value', gender);
    } else if (firstname) {
      params = params
        .set('key', 'firstName')
        .set('value', firstname.trim());
    }

    params = params
      .set('limit', limit)
      .set('skip', skip)
      .set('select', 'id,firstName,lastName,age,gender,role,username,image');

    return this.http.get<Users>(`${environment.users}/filter`, { params });
  }

  public getUserById(id: string): Observable<User> {
    return this.http.get<User>(`${environment.users}/${id}`);
  }

  public postUser(userForm: UserForm): Observable<User> {
    return this.http.post<User>(`${environment.users}/add`, userForm);
  }

  public updateUser(userForm: UserForm, id: number): Observable<User> {
    return this.http.patch<User>(`${environment.users}/${id}`, userForm);
  }

  public deleteUser(id: number): Observable<DeleteUser> {
    return this.http.delete<DeleteUser>(`${environment.users}/${id}`);
  }

}
