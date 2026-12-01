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
import { Router, RouterLink } from "@angular/router";
import { UsersServices } from '../../../services/users-services';
import { HttpErrorResponse } from '@angular/common/http';
import { User } from '../../../interfaces/users';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Breadcrumb } from '../../../shared/breadcrumb/breadcrumb';

@Component({
  selector: 'app-agregar-usuario',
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
  templateUrl: './agregar-usuario.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './agregar-usuario.scss',
})
export class AgregarUsuario implements OnInit {
  private readonly formBuilder: FormBuilder = inject<FormBuilder>(FormBuilder);
  private readonly router: Router = inject<Router>(Router);
  public loading: WritableSignal<boolean> = signal<boolean>(false);
  private usersServices: UsersServices = inject<UsersServices>(UsersServices);
  private readonly snackBar = inject(MatSnackBar);
  public userForm!: FormGroup;

  ngOnInit(): void {
    this.buildForm();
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

  public submitUser(): void {

    if (this.userForm.valid) {
      this.loading.set(true);
      this.userForm.disable();

      this.usersServices.postUser(this.userForm.value).subscribe({
        next: (user: User) => {
          this.loading.set(false);
          this.userForm.enable();
          this.userForm.reset();

          this.snackBar.open(
            `Usuario ${user.firstName} ${user.lastName} creado correctamente.`,
            'Cerrar',
            { duration: 3000, panelClass: ['success-snackbar'], horizontalPosition: 'end', verticalPosition: 'top' },
          );

          this.router.navigate(['/users']);
        }, error: (error: HttpErrorResponse) => {
          this.loading.set(false);
          this.userForm.enable();

          this.snackBar.open(
            error?.error?.message ? error?.error?.message : 'No fue posible crear el usuario',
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
