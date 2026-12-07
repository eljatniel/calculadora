import { Injectable, signal } from '@angular/core';

export type Operador = '+' | '−' | '×' | '÷';

type Evaluacion =
  | { resultado: number }
  | { error: 'division-por-cero' | 'fuera-de-rango' };

@Injectable({ providedIn: 'root' })
export class CalculadoraService {
  readonly pantalla = signal('0');

  private primerOperando: number | null = null;
  private operador: Operador | null = null;
  private esperandoSegundoOperando = false;
  private hayError = false;

  ingresarDigito(digito: string): void {
    if (this.hayError) {
      this.limpiar();
    }

    if (this.esperandoSegundoOperando) {
      this.pantalla.set(digito);
      this.esperandoSegundoOperando = false;
      return;
    }

    const actual = this.pantalla();
    this.pantalla.set(actual === '0' ? digito : actual + digito);
  }

  seleccionarOperador(operador: Operador): void {
    if (this.hayError) {
      return;
    }

    const valorActual = Number(this.pantalla());
    if (this.operador && !this.esperandoSegundoOperando && this.primerOperando !== null) {
      const resultado = this.evaluar(this.primerOperando, valorActual, this.operador);
      if ('error' in resultado) {
        this.mostrarError(this.textoError(resultado.error));
        return;
      }

      this.pantalla.set(this.formatear(resultado.resultado));
      this.primerOperando = resultado.resultado;
    } else {
      this.primerOperando = valorActual;
    }

    this.operador = operador;
    this.esperandoSegundoOperando = true;
  }

  calcular(): void {
    if (this.hayError || this.operador === null || this.primerOperando === null) {
      return;
    }

    const resultado = this.evaluar(
      this.primerOperando,
      Number(this.pantalla()),
      this.operador,
    );

    if ('error' in resultado) {
      this.mostrarError(this.textoError(resultado.error));
      return;
    }

    this.pantalla.set(this.formatear(resultado.resultado));
    this.primerOperando = null;
    this.operador = null;
    this.esperandoSegundoOperando = true;
  }

  limpiar(): void {
    this.pantalla.set('0');
    this.primerOperando = null;
    this.operador = null;
    this.esperandoSegundoOperando = false;
    this.hayError = false;
  }

  private evaluar(primero: number, segundo: number, operador: Operador): Evaluacion {
    let resultado: number;

    switch (operador) {
      case '+':
        resultado = primero + segundo;
        break;
      case '−':
        resultado = primero - segundo;
        break;
      case '×':
        resultado = primero * segundo;
        break;
      case '÷':
        if (segundo === 0) {
          return { error: 'division-por-cero' };
        }
        resultado = primero / segundo;
        break;
    }

    return Number.isFinite(resultado)
      ? { resultado: Number(resultado.toPrecision(12)) }
      : { error: 'fuera-de-rango' };
  }

  private formatear(valor: number): string {
    return String(valor);
  }

  private textoError(error: 'division-por-cero' | 'fuera-de-rango'): string {
    return error === 'division-por-cero'
      ? 'No se puede dividir entre cero'
      : 'Resultado fuera de rango';
  }

  private mostrarError(mensaje: string): void {
    this.pantalla.set(mensaje);
    this.primerOperando = null;
    this.operador = null;
    this.esperandoSegundoOperando = true;
    this.hayError = true;
  }
}
