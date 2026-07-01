import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';
import { LoadingService } from '../../../core/services/loading.service';

import { LoginRequest, AuthResponse } from '../../../shared/models/auth.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {

  private authService = inject(AuthService);
  private router = inject(Router);
  private toastService = inject(ToastService);
  private loadingService = inject(LoadingService);

  email = '';
  password = '';

  login(): void {

    const payload: LoginRequest = {
      email: this.email,
      password: this.password
    };

    this.loadingService.show();

    this.authService.login(payload).subscribe({

      next: (response: AuthResponse) => {

        localStorage.setItem('token', response.token);
        localStorage.setItem('email', response.email);
        localStorage.setItem('role', response.role);

        this.toastService.show('Login Successful', 'success');

        this.router.navigate(['/dashboard']);

      },

      error: (err) => {

        console.error(err);

        this.toastService.show(
          err?.error?.message || 'Login Failed',
          'error'
        );

      },

      complete: () => {
        this.loadingService.hide();
      }

    });

  }

}