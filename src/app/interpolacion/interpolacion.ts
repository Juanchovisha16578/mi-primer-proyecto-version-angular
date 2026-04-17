import { Component } from '@angular/core';

@Component({
  selector: 'app-interpolacion',
  imports: [],
  templateUrl: './interpolacion.html',
  styleUrl: './interpolacion.css',
})
export class Interpolacion {
  titulo = "Interpolacion de Angular";
  usuario = {
    nombre: "Juan David",
    edad: 26
  };
  mes = 5;

  saludar(){
    return `Hola, ${this.usuario.nombre}`
  }
}
