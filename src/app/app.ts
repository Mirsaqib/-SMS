import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastComponent } from './shared/component/toast/toast.component';
import { LoadingComponent } from './shared/component/loading/loading.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ToastComponent,LoadingComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('sms-client');
}
