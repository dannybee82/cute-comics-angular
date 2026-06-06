import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Spinner } from './components/spinner/spinner';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Spinner],
  template: `
    <router-outlet />
    <app-spinner />
  `,
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('cute-comics-angular');
}
