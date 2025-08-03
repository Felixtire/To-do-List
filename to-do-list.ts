import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-to-do-list',
  imports: [FormsModule, CommonModule],
  templateUrl: './to-do-list.html',
  styleUrl: './to-do-list.scss'
})
export class ToDoList {
  tarefa : string='';
  tarefaConcluida:string='';
  Lista: string[] = [];
  ListaCompletas: string[]=[];


  adicionarTarefa(){
    if(this.tarefa.trim().length===0){
      return;
    }
    this.Lista.push(this.tarefa);
    this.tarefa= '';

  }
  removerTarefa(tarefa:string){
    this.Lista = this.Lista.filter(t=> t !==tarefa);

  }

  marcarCompleta(tarefa:string){
    this.removerTarefa(tarefa);
   this.ListaCompletas.push(tarefa);

  }
  removerTarefaConcluida(t:string){
    this.ListaCompletas = this.ListaCompletas.filter(tc => tc !==t);
  }


}
