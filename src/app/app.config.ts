import { ApplicationConfig, inject, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { HttpEvent, HttpEventType, HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { finalize, Observable, tap } from 'rxjs';
import { LoadingService } from './services/loading/loading.service';

export function loadingInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> {
  const loadingService = inject(LoadingService);
  
  // Show loading spinner when request starts
  loadingService.isLoading.next(true);

  return next(req).pipe(
    tap(event => {
      // Hide loading spinner when response is received
      if (event.type === HttpEventType.Response || event.type === HttpEventType.User || event.type === HttpEventType.ResponseHeader) {
        loadingService.isLoading.next(false);
      }
    }),
    // Use finalize to ensure loading is hidden even if there's an error
    finalize(() => {
      loadingService.isLoading.next(false);
    })
  );
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};
