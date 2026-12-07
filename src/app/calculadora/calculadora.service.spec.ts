import { CalculadoraService } from './calculadora.service';

describe('CalculadoraService', () => {
  let calculadora: CalculadoraService;

  beforeEach(() => {
    calculadora = new CalculadoraService();
  });

  it('resuelve operaciones consecutivas de izquierda a derecha', () => {
    calculadora.ingresarDigito('8');
    calculadora.seleccionarOperador('+');
    calculadora.ingresarDigito('2');
    calculadora.seleccionarOperador('×');
    calculadora.ingresarDigito('3');
    calculadora.calcular();

    expect(calculadora.pantalla()).toBe('30');
  });

  it('muestra un error al dividir entre cero y permite limpiar', () => {
    calculadora.ingresarDigito('8');
    calculadora.seleccionarOperador('÷');
    calculadora.ingresarDigito('0');
    calculadora.calcular();

    expect(calculadora.pantalla()).toBe('No se puede dividir entre cero');

    calculadora.limpiar();
    expect(calculadora.pantalla()).toBe('0');
  });
});
