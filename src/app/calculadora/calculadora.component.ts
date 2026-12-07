import { Component, inject } from '@angular/core';
import { CalculadoraService, Operador } from './calculadora.service';

@Component({
  selector: 'app-calculadora',
  standalone: true,
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.css',
})
export class CalculadoraComponent {
  protected readonly calculadora = inject(CalculadoraService);

  protected ingresarDigito(digito: string): void {
    this.calculadora.ingresarDigito(digito);
  }

  protected seleccionarOperador(operador: Operador): void {
    this.calculadora.seleccionarOperador(operador);
  }
}
