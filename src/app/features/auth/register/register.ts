import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';
import { LoadingService } from '../../../core/services/loading.service';

import { RegisterRequest } from '../../../shared/models/auth.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class RegisterComponent {

  private authService = inject(AuthService);
  private router = inject(Router);
  private toastService = inject(ToastService);
  private loadingService = inject(LoadingService);

  username = '';
  email = '';
  password = '';

  register(): void {

    const payload: RegisterRequest = {
      username: this.username,
      email: this.email,
      password: this.password
    };

    this.loadingService.show();

    this.authService.register(payload).subscribe({

      next: () => {

        this.toastService.show(
          'Registration Successful',
          'success'
        );

        this.router.navigate(['/']);

      },

      error: (err) => {

        console.error(err);

        this.toastService.show(
          err?.error?.message || 'Registration Failed',
          'error'
        );

      },

      complete: () => {
        this.loadingService.hide();
      }

    });

  }

}