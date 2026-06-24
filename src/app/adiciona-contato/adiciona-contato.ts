import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { Injectable } from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { Cabecalho } from "../cabecalho/cabecalho";

@Component({
  selector: 'app-adiciona-contato',
  imports: [ReactiveFormsModule, DatePipe, Cabecalho],
  templateUrl: './adiciona-contato.html',
  styleUrl: './adiciona-contato.css',
})

export class AdicionaContato{
  
  constructor(private agendaService: AgendaService){
  }

  get contatos() {
    return this.agendaService.obterTodos();
  } 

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
    const adicionou = this.agendaService.adicionar(contato);
    if(adicionou) {
      alert("sucesso!");
    }else{
      alert("ja existe pae");
    }
    console.log(this.agendaService.obterTodos());
    this.formulario.reset();
  }
  removerContato(contato: Contato) {
      this.agendaService.remover(contato);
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

@Injectable({
  providedIn: 'root' 
})


export class AgendaService {
  
  private contatos: Contato[] = [];
  
  existe(c: Contato): boolean{
    return this.contatos.find(contato => contato.email === c.email) !== undefined;
  
  }
  
  adicionar(c: Contato): boolean {
    if (this.existe(c)){
      return false;
    }
    this.contatos.push(c);
    return true;
  }
  
  remover(c: Contato): boolean{
    const indice = this.contatos.indexOf(c);

    if (indice  !== -1){
      this.contatos.splice(indice, 1);
      return true;
    }
    return false;
  }
  obterTodos(): Contato[]{
    return this.contatos;
  }
}
