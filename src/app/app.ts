import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SpinnerComponent } from './components/spinner/spinner.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SpinnerComponent],
  template: `
    <router-outlet />
    <app-spinner />
  `,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('cute-comics-angular');
}