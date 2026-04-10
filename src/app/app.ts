import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HolaMundo } from "./hola-mundo/hola-mundo";
import { Portafolio } from "./portafolio/portafolio";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HolaMundo, Portafolio],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('mi-primer-proyecto');
}
