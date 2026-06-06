import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { Comics } from '../../services/comics/comics';
import { TransparentDialog } from '../../components/transparent-dialog/transparent-dialog';

@Component({
  selector: 'app-cute-comics-gallery',
  imports: [TransparentDialog, NgOptimizedImage],
  templateUrl: './cute-comics-gallery.html',
  styleUrl: './cute-comics-gallery.scss',
})
export class CuteComicsGallery implements OnInit {
  readonly dialogOpen = signal(false);
  readonly selectedComic = signal<Comic | null>(null);
  protected comics: WritableSignal<Comic[]> = signal([]);

  private comicsService = inject(Comics);

  ngOnInit(): void {
    this.comicsService.getAll().subscribe({
      next: (comics: Comic[]) => {
        this.comics.set(comics);
      },
    });
  }

  openDialog(comic: Comic): void {
    this.selectedComic.set(comic);
    this.dialogOpen.set(true);
  }

  closeDialog(): void {
    this.dialogOpen.set(false);
    this.selectedComic.set(null);
  }
}
