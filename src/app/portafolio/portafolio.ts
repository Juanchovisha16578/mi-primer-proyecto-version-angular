import { CommonModule } from '@angular/common';
import { Component, OnInit, Renderer2 } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-portafolio',
  standalone: true,
  imports: [CommonModule, FormsModule],//Aqui hay que importar el FormsModule para el uso de Inputs
  templateUrl: './portafolio.html',
  styleUrl: './portafolio.css',
})
export class Portafolio {
  //Ejercicio 1 
  nombreUsuario: string = 'Juan David';
  
  //Ejercicio 2 
  listaProductos: string[] = ['Leche', 'Huevos', 'Aceite', 'Pan']

  constructor() {
  }

  //Ejercicio 3 
  modoOscuro: boolean = false;

  alternarFondo() {
    //El símbolo "!" invierte el valor: de true a false y viceversa
    this.modoOscuro = !this.modoOscuro;
  }

  //Ejercicio 4
  emailInput: string = '';    // Aquí se guarda lo que escribes
  mensajeDom: string = '';    // El mensaje que verá el usuario
  esValido: boolean = false;  // Para saber si el color será verde o rojo

  validarEmail(): boolean {
    // Expresión regular estándar para emails
    const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    this.esValido = patron.test(this.emailInput);

    if (this.esValido) {
      this.mensajeDom = '¡El correo es válido! ✨';
    } else {
      this.mensajeDom = 'Correo no válido. Debe contener @ y un dominio (ej. .com)';
    }

    return this.esValido;
  }
  
  
}
