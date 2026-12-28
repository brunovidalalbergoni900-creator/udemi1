import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ItemLista } from './itemlista';
//atennção, o auto-import pode fazer imports errados
import { NgClass } from '@angular/common';

@Component({
  imports: [FormsModule, NgClass],
  selector: 'app-listas',
  styleUrl: './listas.css',
  templateUrl: './listas.html',
})
export class Listas {

  item: string = '';
  lista: ItemLista[] = [];

  //o push retorna um numero
  //(...) servem para "abrir" uma lista ou um objeto e espalhar os itens que estão lá dentro no novo local.
  adicionarALista() {
    if (this.item.length > 0) {
      //novo item do tipo itemLista onde o nome é o let e o tipo do objeto e o new
      let itemLista = new ItemLista();

      itemLista.nome = this.item
      itemLista.id = this.lista.length + 1;

      this.lista.push(itemLista)

      this.item = ''

      //this.lista.push(this.item) isso vai pegar porém a lista estara desorganizada
    }
  }

  riscarItem(itemLista: ItemLista) {
    itemLista.comprado = !itemLista.comprado
  }

  limparLista() {
    this.lista = [];
  }
}

