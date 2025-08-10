import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { FormularioComponent } from '../formulario/formulario.component';
import { TabelaComponent } from '../tabela/tabela.component';
@Component({
  selector: 'app-componente12',
  standalone: true,
  imports: [MatButtonModule, FormularioComponent, TabelaComponent],
  templateUrl: './componente12.component.html',
  styleUrl: './componente12.component.css',
})
export class Componente12Component {
  anoes: string[] = [
    'Mestre',
    'Zangado',
    'Feliz',
    'Dunga',
    'Soneca',
    'Dengoso',
    'Atchim',
  ];

  cadastrar(nome: string) {
    this.anoes.push(nome);
  }
}
