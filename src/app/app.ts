import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HolaMundo } from "./hola-mundo/hola-mundo";
import { Portafolio } from "./portafolio/portafolio";
import { ComponenteInline } from "./componente-inline/componente-inline";
import { Interpolacion } from "./interpolacion/interpolacion";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HolaMundo, Portafolio, ComponenteInline, Interpolacion],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = "Hola nuevo mundo en rojo!";
}
