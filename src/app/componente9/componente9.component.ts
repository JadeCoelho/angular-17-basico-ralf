import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Pessoa } from '../modelo/Pessoa';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-componente9',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './componente9.component.html',
  styleUrl: './componente9.component.css',
})
export class Componente9Component {
  formulario = new FormGroup({
    nome: new FormControl('', [Validators.required, Validators.minLength(3)]),
    idade: new FormControl(null, [
      Validators.required,
      Validators.min(0),
      Validators.max(120),
    ]),
    cidade: new FormControl('', [Validators.required, Validators.minLength(3)]),
  });

  btnCadastrar: boolean = true;
  pessoas: Pessoa[] = [];
  indice: number = -1; //garantia de que vai começar sem ninguém selecionado (a partir de 0 já tem)

  cadastrarPessoa() {
    //cadastro no vetor
    this.pessoas.push(this.formulario.value as Pessoa);

    //limpeza dos inputs
    this.formulario.reset();
    //visualização via console
    console.table(this.pessoas);
  }

  selecionarPessoa(indice: number){
    this.indice = indice;

    this.formulario.setValue({
      nome: this.pessoas[indice].nome,
      idade: this.pessoas[indice].idade,
      cidade: this.pessoas[indice].cidade,
    });

    this.btnCadastrar = false;
  }

  alterarPessoa(){
    this.pessoas[this.indice] = this.formulario.value as Pessoa;

    this.formulario.reset();

    this.btnCadastrar = true;
  }

  excluirPessoa(){
    this.pessoas.splice(this.indice, 1);

    this.formulario.reset();

    this.btnCadastrar = true;
  }

  cancelar(){
    this.formulario.reset();

    this.btnCadastrar = true;
  }
}
