import { Component, inject, OnInit, signal, WritableSignal, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { AuthService } from '../../services/auth-service';
import { HttpErrorResponse } from '@angular/common/http';
import { User } from '../../interfaces/user';
import { DataManagerService } from '../../services/data-manager-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinner,
    ReactiveFormsModule
],
  templateUrl: './login.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './login.scss',
})
export class Login implements OnInit {
  private readonly router: Router = inject(Router);
  private readonly formBuilder: FormBuilder = inject<FormBuilder>(FormBuilder);
  private readonly authService: AuthService = inject<AuthService>(AuthService);
  private readonly dataManagerService: DataManagerService = inject<DataManagerService>(DataManagerService);
  public loading: WritableSignal<boolean> = signal<boolean>(false);
  public loginError: WritableSignal<string> = signal<string>('');
  public loginForm!: FormGroup;

  ngOnInit(): void {
    this.buildForm();
  }

  private buildForm(): void {

    this.loginForm = this.formBuilder.group({
      username: ['', Validators.compose([Validators.required])],
      password: ['', Validators.compose([Validators.required])]
    });

  }

  public login(): void {
    this.loginError.set('');

    if (this.loginForm.valid) {
      this.loading.set(true);

      this.authService.login(this.loginForm.value).subscribe({
        next: (user: User) => {
          this.dataManagerService.setSessionStorageUser(user);
          this.loading.set(false);
          this.router.navigate(['/home']);
        }, error: (error: HttpErrorResponse) => {
          this.loginError.set(error?.error?.message);
          this.loading.set(false);
        }
      });

    } else {
      this.loginForm.markAllAsTouched();
    }

  }

}
