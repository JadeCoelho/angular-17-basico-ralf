import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-componente7',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './componente7.component.html',
  styleUrl: './componente7.component.css',
})
export class Componente7Component {
  nome: string = '';
  cidade: string = '';
}
