import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { Toast } from '../../shared/models/toast.model';

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  private toastSubject = new Subject<Toast>();
  toast$ = this.toastSubject.asObservable();

  show(
    message: string,
    type: 'success' | 'error' | 'info' = 'info'
  ): void {

    console.log('ToastService.show() =>', {
      message,
      type
    });

    this.toastSubject.next({
      message,
      type
    });
  }
}