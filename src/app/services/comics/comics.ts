import { inject, Service } from '@angular/core';
import { delay, map, Observable, of } from 'rxjs';
import { Loading } from '../loading/loading';

@Service()
export class Comics {

  private loadingService = inject(Loading);

  getAll(): Observable<Comic[]> {
    this.loadingService.isLoading.next(true);
    return of([
      {
        id: 1,
        title: 'The Dutiful Noblewoman\'s (real) Life',
        image: '/cute-comics/comic-001.jpg',
        width: 800,
        height: 800
      },
      {
        id: 2,
        title: 'Rory\'s Red Hair Adventure',
        image: '/cute-comics/comic-002.jpg',
        width: 597,
        height: 800
      },
      {
        id: 3,
        title: 'Best Friend',
        image: '/cute-comics/comic-003.jpg',
        width: 868,
        height: 800
      },
      {
        id: 4,
        title: 'The Perfect Swing',
        image: '/cute-comics/comic-004.jpg',
        width: 534,
        height: 800
      },
      {
        id: 5,
        title: 'Cloud-cotton Candy Time',
        image: '/cute-comics/comic-005.jpeg',
        width: 800,
        height: 800
      },
      {
        id: 6,
        title: 'Life at Castle Cute',
        image: '/cute-comics/comic-006.jpeg',
        width: 800,
        height: 800
      },
      {
        id: 7,
        title: 'Resisting Urge',
        image: '/cute-comics/comic-007.jpg',
        width: 927,
        height: 800
      },
      {
        id: 8,
        title: 'Purrr-fect Friend',
        image: '/cute-comics/comic-008.jpg',
        width: 706,
        height: 800
      },
      {
        id: 9,
        title: 'Chibi Goth Adventures',
        image: '/cute-comics/comic-009.jpg',
        width: 525,
        height: 800
      },
      {
        id: 10,
        title: 'The Angel and the Fluffy Seal',
        image: '/cute-comics/comic-010.jpg',
        width: 800,
        height: 800
      },
      {
        id: 11,
        title: 'Mission: Cute Ice Army',
        image: '/cute-comics/comic-011.jpeg',
        width: 800,
        height: 800
      },
      {
        id: 12,
        title: 'Camping with my Friend',
        image: '/cute-comics/comic-012.jpg',
        width: 534,
        height: 800
      },
    ]).pipe(
      delay(3000),
      map((data) => {
         if(!data) {
          throw new Error('No data');
        }

        this.loadingService.isLoading.next(false);
        return data;
      })
    );
  }

}
