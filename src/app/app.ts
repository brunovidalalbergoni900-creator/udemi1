import { Component, signal } from '@angular/core';
import { Calculadora } from './calculadora/calculadora';
import { Listas } from './listas/listas';

@Component({
  imports: [Calculadora, Listas],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('projeto-de-calculadora');
}
