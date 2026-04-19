import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tarjeta',
  imports: [],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css',
})
export class Tarjeta {
  @Input() name: string = 'Ingresar Nombre';
  @Input() age: number = 0;

  likes: number = 0;

  addLikes() {
    this.likes++;
  }
}
