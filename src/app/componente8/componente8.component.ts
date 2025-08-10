import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-componente8',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './componente8.component.html',
  styleUrl: './componente8.component.css'
})
export class Componente8Component {
  formulario = new FormGroup({
    nome: new FormControl(''),
    cidade: new FormControl('')
  })
}
