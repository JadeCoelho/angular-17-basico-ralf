import { Component } from '@angular/core';

@Component({
  selector: 'app-componente6',
  standalone: true,
  imports: [],
  templateUrl: './componente6.component.html',
  styleUrl: './componente6.component.css'
})
export class Componente6Component {
  media: number = 8;

  items: string[] = ['Banana', 'Maçã', 'Laranja', 'Uva', 'Morango'];

  curso: string = 'Angular';
}
