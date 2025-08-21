import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  listaNomes = '';
  qtdGrupos = 2;
  grupos: string[][] = [];

  sortearGrupos() {
    // Limpar grupos anteriores
    this.grupos = [];

    //separar nomes por linha e remover espaços
    const nomes = this.listaNomes.split('\n').map(nome => nome.trim()).filter(nome => nome !== '');

    // Verificar se a lista de nomes está vazia
    if (nomes.length === 0) {
      alert('Por favor, insira pelo menos um nome.');
      return;
    }
    // Verificar se a quantidade de grupos é válida
    if (this.qtdGrupos <= 0 || this.qtdGrupos > nomes.length) {
      alert('Quantidade de grupos inválida. Deve ser pelo menos 1 grupo.');
      return;
    }
    // Embaralhar os nomes
    const nomesEmbaralhados = this.embaralharArray([...nomes ] );

    // Dividir grupos
    this.grupos = this.dividirEmGrupos(nomesEmbaralhados, this.qtdGrupos);
  }
    embaralharArray(array: string[]): string[] {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }
    //Divide os nomes em N grupos
  dividirEmGrupos(nomes: string[], numGrupos: number): string[][] {
    const grupos = Array.from({ length: numGrupos }, () => [] as string[]);
    nomes.forEach((nome, index) => {
      grupos[index % numGrupos].push(nome);
    });
    return grupos;
  }
  
}
