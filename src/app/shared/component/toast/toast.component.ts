import { Component, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ToastService } from '../../../core/services/toast.service';
import { Toast } from '../../models/toast.model';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.css']
})
export class ToastComponent {

  private toastService = inject(ToastService);
  private cdr = inject(ChangeDetectorRef);

  toasts: Toast[] = [];

  constructor() {

    console.log('✅ ToastComponent CREATED');

    this.toastService.toast$.subscribe((toast: Toast) => {

      console.log('✅ Toast RECEIVED =>', toast);

      this.toasts.push(toast);

      console.log('Current Toasts:', this.toasts);

      this.cdr.detectChanges();

      setTimeout(() => {

        this.toasts.shift();

        this.cdr.detectChanges();

      }, 3000);

    });

  }

}