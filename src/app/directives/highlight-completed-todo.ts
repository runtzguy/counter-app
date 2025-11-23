import { Directive, input, effect, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[appHighlightCompletedTodo]',
  standalone: true,
})
export class HighlightCompletedTodo {
  isCompleted = input(false);
  el = inject(ElementRef)

  stylesEfect = effect(() => {
    if (this.isCompleted()) {
      this.el.nativeElement.style.textDecoration = 'line-through';
      this.el.nativeElement.style.color = 'green';
      this.el.nativeElement.style.backgroundColor = 'lightgray';
    } else {
      this.el.nativeElement.style.textDecoration = 'none';
      this.el.nativeElement.style.color = '#000';
      this.el.nativeElement.style.backgroundColor = '#fff';
    }
  })
}
