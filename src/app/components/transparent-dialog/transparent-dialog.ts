import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-transparent-dialog',
  imports: [NgOptimizedImage],
  templateUrl: './transparent-dialog.html',
  styleUrl: './transparent-dialog.scss',
})
export class TransparentDialog {

  readonly data: InputSignal<Comic> = input.required<Comic>();

  close: OutputEmitterRef<boolean> = output<boolean>();

  closeDialog(): void {
    this.close.emit(true);
  }

}
