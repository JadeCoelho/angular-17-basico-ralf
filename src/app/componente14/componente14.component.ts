import { Component } from '@angular/core';

@Component({
  selector: 'app-componente14',
  standalone: true,
  imports: [],
  templateUrl: './componente14.component.html',
  styleUrl: './componente14.component.css',
})
export class Componente14Component {
  nome: string = 'Jade';
  media: number = 0;

  calcularMedia(n1: number, n2: number) {
    return (n1 + n2) / 2;
  }
}
