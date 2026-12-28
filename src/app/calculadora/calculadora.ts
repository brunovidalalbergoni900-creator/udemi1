import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; //vai ser usado no ngModel


@Component({
  imports: [FormsModule],
  selector: 'app-calculadora',
  styleUrl: './calculadora.css',
  templateUrl: './calculadora.html',
})
export class Calculadora {

textoLigado: boolean = false;
//instale a estenção angular linguage serviçe
//aqeui n pode haver (-) nos nomes das variaveis
//this é para referenciar as variaves
numero1: number = 0;
numero2: number = 0;
resultado: number = 0;

calcularResultado(){
  this.textoLigado = true;
  this.resultado = this.numero1 + this.numero2;
}
}

