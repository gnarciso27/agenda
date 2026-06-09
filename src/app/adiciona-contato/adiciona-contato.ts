import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-adiciona-contato',
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './adiciona-contato.html',
  styleUrl: './adiciona-contato.css',
})

export class AdicionaContato{

  contatos: Contato[] = [];
  
  formulario = new FormGroup({
    nome: new FormControl('', Validators.required),
    telefone: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    niver: new FormControl('', Validators.required),
    tipo: new FormControl('', Validators.required),
  })
  
  adicionarContato(){
    console.log('Botão clicado');
    const contato = new Contato(
      this.formulario.value.nome!,
      this.formulario.value.telefone!,
      this.formulario.value.email!,
      new Date(this.formulario.value.niver!),
      this.formulario.value.tipo!
    )
    this.contatos.push(contato);
    console.log(this.contatos);
    this.formulario.reset();
  }
}


export class Contato {
  nome: string;
  telefone: string;
  email: string;
  niver: Date;
  tipo: string;

  constructor(no: string, te: string, em: string, ni: Date, ti: string){
    this.nome = no;
    this.telefone = te;
    this.email = em;
    this.niver = ni;
    this.tipo = ti;
  }
}