import { ProdutoService } from './../servicos/produto.service';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Produto } from '../modelo/Produto';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-componente11',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './componente11.component.html',
  styleUrl: './componente11.component.css',
})
export class Componente11Component implements OnInit {
  produtos: Produto[] = [];

  btnCadastrar: boolean = true;

  formulario = new FormGroup({
    id: new FormControl(null),
    nome: new FormControl(''),
    valor: new FormControl(null),
  });

  constructor(private produtoService: ProdutoService) {}

  ngOnInit() {
    this.selecionar();
  }

  selecionar() {
    this.produtoService.selecionar().subscribe((prods) => {
      this.produtos = prods;
    });
  }

  cadastrar() {
    const novoProduto = {
      nome: this.formulario.value.nome,
      valor: this.formulario.value.valor,
    } as Produto;
    this.produtoService.cadastrar(novoProduto).subscribe((prod) => {
      this.produtos.push(prod);
      this.formulario.reset();
    });
  }

  selecionarProduto(indice: number) {
    this.formulario.setValue({
      id: this.produtos[indice].id,
      nome: this.produtos[indice].nome,
      valor: this.produtos[indice].valor,
    });
    this.btnCadastrar = false;
  }

  alterar() {
    this.produtoService
      .alterar(this.formulario.value as Produto)
      .subscribe((prod) => {
        let indice = this.produtos.findIndex(
          (prod) => prod.id === this.formulario.value.id
        );

        this.produtos[indice] = prod;
        this.formulario.reset();
        this.btnCadastrar = true;
      });
  }

  remover() {
    this.produtoService.remover(this.formulario.value.id).subscribe(() => {
      let indice = this.produtos.findIndex((prod) => prod.id === this.formulario.value.id);
      this.produtos.splice(indice, 1);
      this.formulario.reset();
      this.btnCadastrar = true;
    });
  }
}
