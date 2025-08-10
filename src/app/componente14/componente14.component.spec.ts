import { TestBed } from '@angular/core/testing';

import { Componente14Component } from './componente14.component';

describe('Testando componente 14', () => {
  let component: Componente14Component;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Componente14Component],
    }).compileComponents();
  });

  it('validar variável nome', () => {
    // Fixture
    const fixture = TestBed.createComponent(Componente14Component);

    // Obter as variáveis e funções do componente
    const componente = fixture.componentInstance;

    // Validação
    expect(componente.nome).toEqual('Jade');
  });

  it('Validar o valor inicial da variável média', () => {
    const fixture = TestBed.createComponent(Componente14Component);

    const componente = fixture.componentInstance;

    expect(componente.media).toEqual(0);
  });

  it('Validar o método de calcular média', () => {
    const fixture = TestBed.createComponent(Componente14Component);

    const componente = fixture.componentInstance;

    const retorno = componente.calcularMedia(10, 8);

    expect(retorno).toEqual(9);
  });
});
