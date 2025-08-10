import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MediaPipe } from "../pipes/media.pipe";

@Component({
  selector: 'app-componente10',
  standalone: true,
  imports: [CommonModule, MediaPipe],
  templateUrl: './componente10.component.html',
  styleUrl: './componente10.component.css',
})
export class Componente10Component {
  nome: string = 'Jade';
  obj: any = {
    nome: 'Jade',
    apelido: 'Jadinha',
  };

  // Vetor de objetos
  alunos: any = [
    { nome: 'Ana', nota1: 8, nota2: 9 },
    { nome: 'Julio', nota1: 7, nota2: 8 },
    { nome: 'Letícia', nota1: 3, nota2: 2.5 },
    { nome: 'Ricardo', nota1: 7, nota2: 7 },
  ];
}
