import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-componente5',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './componente5.component.html',
  styleUrl: './componente5.component.css',
})
export class Componente5Component {
  nomes: string[] = ['Cléber', 'Clóvis', 'Dênis', 'Rosangela', 'Lourdes'];

  linguagem: string = 'HTML';

  condicao: boolean = false;

  lista: string[] = [
    'Aprovado',
    'Aprovado',
    'Reprovado',
    'Aprovado',
    'Reprovado',
    'Aprovado',
  ];
}
