import { Component, inject, OnInit, signal, WritableSignal, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { UsersServices } from '../../../services/users-services';
import { HttpErrorResponse } from '@angular/common/http';
import { User } from '../../../interfaces/users';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Breadcrumb } from '../../../shared/breadcrumb/breadcrumb';

@Component({
  selector: 'app-detalle-usuario',
  imports: [
    MatIconModule,
    MatCardModule,
    MatDividerModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    RouterLink,
    ReactiveFormsModule,
    MatProgressSpinner,
    Breadcrumb
  ],
  templateUrl: './detalle-usuario.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './detalle-usuario.scss',
})
export class DetalleUsuario {
  private readonly formBuilder: FormBuilder = inject<FormBuilder>(FormBuilder);
  private readonly router: Router = inject<Router>(Router);
  public loading: WritableSignal<boolean> = signal<boolean>(false);
  public isEdit: WritableSignal<boolean> = signal<boolean>(false);
  public id: WritableSignal<number> = signal<number>(0);
  private readonly activatedRoute: ActivatedRoute = inject<ActivatedRoute>(ActivatedRoute);
  private usersServices: UsersServices = inject<UsersServices>(UsersServices);
  private readonly snackBar = inject(MatSnackBar);
  public userForm!: FormGroup;

  ngOnInit(): void {
    const id: string | null = this.activatedRoute.snapshot.paramMap.get('id');
    this.isEdit.set(this.router.routerState.snapshot.url.includes('edit'));

    this.buildForm();

    if (!this.isEdit()) {
      this.userForm.disable();
    }

    if (id) {
      this.getUsersById(id);
    }

  }

  private buildForm(): void {

    this.userForm = this.formBuilder.group({
      firstName: ['', Validators.compose([Validators.required])],
      lastName: ['', Validators.compose([Validators.required])],
      age: [null, Validators.compose([Validators.required])],
      gender: ['', Validators.compose([Validators.required])],
      role: ['', Validators.compose([Validators.required])],
      username: ['', Validators.compose([Validators.required])]
    });

  }

  private getUsersById(id: string): void {

    this.usersServices.getUserById(id).subscribe({
      next: (user: User) => {
        this.id.set(user.id);

        this.userForm.patchValue({
          firstName: user.firstName,
          lastName: user.lastName,
          age: user.age,
          gender: user.gender,
          role: user.role,
          username: user.username
        });

      }, error: (error: HttpErrorResponse) => {

        this.snackBar.open(
          error?.error?.message ? error?.error?.message : 'No fue posible obtener el usuario',
          'Cerrar',
          { duration: 3000, panelClass: ['error-snackbar'], horizontalPosition: 'end', verticalPosition: 'top' }
        );

      }
    });

  }

  public submitUser(): void {

    if (this.userForm.valid) {
      this.loading.set(true);
      this.userForm.disable();

      this.usersServices.updateUser(this.userForm.value, this.id()).subscribe({
        next: (user: User) => {
          this.loading.set(false);
          this.userForm.enable();
          this.userForm.reset();

          this.snackBar.open(
            `Usuario ${user.firstName} ${user.lastName} editado correctamente.`,
            'Cerrar',
            { duration: 3000, panelClass: ['success-snackbar'], horizontalPosition: 'end', verticalPosition: 'top' },
          );

          this.router.navigate(['/users']);
        }, error: (error: HttpErrorResponse) => {
          this.loading.set(false);
          this.userForm.enable();

          this.snackBar.open(
            error?.error?.message ? error?.error?.message : 'No fue posible editar el usuario',
            'Cerrar',
            { duration: 3000, panelClass: ['error-snackbar'], horizontalPosition: 'end', verticalPosition: 'top' }
          );

        }
      });

    } else {
      this.userForm.markAllAsTouched();
    }

  }

}
