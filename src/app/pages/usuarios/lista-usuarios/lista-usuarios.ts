import { Component, inject, OnInit, Signal, signal, viewChild, WritableSignal, ChangeDetectionStrategy } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { UsersServices } from '../../../services/users-services';
import { HttpErrorResponse } from '@angular/common/http';
import { Users, User } from '../../../interfaces/users';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { debounceTime, Subject } from 'rxjs';

import { RouterLink } from "@angular/router";
import { MatSnackBar } from '@angular/material/snack-bar';
import { DeleteUser } from '../../../interfaces/delete-user';
import { Breadcrumb } from '../../../shared/breadcrumb/breadcrumb';

@Component({
  selector: 'app-lista-usuarios',
  imports: [
    MatTableModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSortModule,
    MatProgressSpinner,
    RouterLink,
    Breadcrumb
],
  templateUrl: './lista-usuarios.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './lista-usuarios.scss',
})
export class ListaUsuarios implements OnInit {
  private readonly usersServices: UsersServices = inject<UsersServices>(UsersServices);
  public displayedColumns: string[] = ['firstName', 'lastName', 'age', 'gender', 'role', 'username', 'image', 'edit', 'delete', 'detail'];
  public dataSource: MatTableDataSource<User, MatPaginator> = new MatTableDataSource<User>([]);
  public total: WritableSignal<number> = signal<number>(0);
  public limit: WritableSignal<number> = signal<number>(5);
  public skip: WritableSignal<number> = signal<number>(0);
  public sortBy: WritableSignal<string> = signal<string>('');
  public order: WritableSignal<string> = signal<string>('');
  public gender: WritableSignal<string> = signal<string>('');
  public firstname: WritableSignal<string> = signal<string>('');
  public isLoadingResults: WritableSignal<boolean> = signal<boolean>(false);
  private readonly debouncer: Subject<void> = new Subject();
  private paginator: Signal<MatPaginator> = viewChild.required(MatPaginator);
  private readonly snackBar = inject(MatSnackBar);

  ngOnInit(): void {
    this.initDebounceTime();
    this.getUsers();
  }

  private getUsers(limit?: number, skip?: number, sortBy?: string, order?: string): void {
    this.isLoadingResults.set(true);

    this.usersServices.getUsers(limit, skip, sortBy, order).subscribe({
      next: (users: Users) => {
        this.total.set(users.total);
        this.dataSource.data = users.users;
        this.isLoadingResults.set(false);
      }, error: (error: HttpErrorResponse) => {
        this.isLoadingResults.set(false);

        this.snackBar.open(
          error?.error?.message ? error?.error?.message : 'No fue posible obtener los usuarios',
          'Cerrar',
          { duration: 3000, panelClass: ['error-snackbar'] }
        );


      }
    });

  }

  private getUsersByFilters(limit?: number, skip?: number, gender?: string, firstname?: string): void {
    this.isLoadingResults.set(true);

    this.usersServices.getUsersByFilters(limit, skip, gender, firstname).subscribe({
      next: (users: Users) => {
        this.total.set(users.total);
        this.dataSource.data = users.users;
        this.isLoadingResults.set(false);
      }, error: (error: HttpErrorResponse) => {
        this.isLoadingResults.set(false);

        this.snackBar.open(
          error?.error?.message ? error?.error?.message : 'No fue posible obtener los usuarios',
          'Cerrar',
          { duration: 3000, panelClass: ['error-snackbar'], horizontalPosition: 'end', verticalPosition: 'top' }
        );

      }
    });

  }

  public deleteUser(id: number): void {

    this.usersServices.deleteUser(id).subscribe({
      next: (deleteUser: DeleteUser) => {

        this.snackBar.open(
          `Usuario ${deleteUser.firstName} ${deleteUser.lastName} eliminado correctamente.`,
          'Cerrar',
          { duration: 3000, panelClass: ['success-snackbar'], horizontalPosition: 'end', verticalPosition: 'top' },
        );

        this.resetPaginator();
        this.searchUsers();
      }, error: (error: HttpErrorResponse) => {

        this.snackBar.open(
          error?.error?.message ? error?.error?.message : 'No fue posible eliminar el usuario',
          'Cerrar',
          { duration: 3000, panelClass: ['error-snackbar'], horizontalPosition: 'end', verticalPosition: 'top' }
        );

      }
    });

  }

  public onPageChange(event: PageEvent): void {
    this.limit.set(event.pageSize);
    this.skip.set(event.pageIndex * event.pageSize);
    this.searchUsers();
  }

  public onSortChange(sort: Sort): void {

    if (sort.direction === '') {
      this.sortBy.set('');
      this.order.set('');
    } else {
      this.sortBy.set(sort.active);
      this.order.set(sort.direction === 'desc' ? 'desc' : 'asc');
    }

    this.resetFilters();
    this.resetPaginator();
    this.searchUsers();
  }

  public onSelectChange(event: MatSelectChange): void {
    this.gender.set(event.value);
    this.firstname.set('');
    this.resetPaginator();
    this.searchUsers();
  }

  public onFirstnameInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.firstname.set(input.value);
    this.gender.set('');
    this.resetPaginator();
    this.debounce();
  }

  private searchUsers(): void {

    if (this.gender() || this.firstname()) {
      this.getUsersByFilters(this.limit(), this.skip(), this.gender(), this.firstname());
    } else {
      this.getUsers(this.limit(), this.skip(), this.sortBy(), this.order());
    }

  }

  public clearFilters(): void {
    this.resetFilters();
    this.resetPaginator();
    this.searchUsers();
  }

  private resetFilters(): void {
    this.gender.set('');
    this.firstname.set('');
  }

  private resetPaginator(): void {
    this.paginator().firstPage();
  }

  private initDebounceTime(): void {
    this.debouncer
      .pipe(
        debounceTime(1000)
      )
      .subscribe(() => {
        this.searchUsers();
      });
  }

  public debounce(): void {
    this.debouncer.next();
  }

}
