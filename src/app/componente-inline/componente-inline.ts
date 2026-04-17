import { Component } from '@angular/core';

@Component({
  selector: 'app-componente-inline',
  imports: [],
  template: `<h1>{{ tituloEnLinea }}</h1> 
  <p>Fuente mas grande</p>`,
  styles: `
  h1, p {
    font-family: sans-serif;
  }
  h1 {
    color: blue;
  }
  p {
    font-size: 50px;
  }`,
})
export class ComponenteInline {
  tituloEnLinea = "Nuevo Componente en Linea"
}
