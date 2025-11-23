import { Component, Signal, signal, Input } from '@angular/core';
import { Counter } from '../counter/counter';

@Component({
  selector: 'app-home',
  imports: [Counter],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  standalone: true,
})
export class Home {
  @Input() test!: Signal<number>;
  output = signal('')

  keyupHandler(event: KeyboardEvent) {
    console.log(event.key)
    this.output.update(() => event.key)
  }
}
