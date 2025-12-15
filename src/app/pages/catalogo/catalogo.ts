import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { CarritoService } from '../../services/carrito.service';
import { JuegoService } from '../../services/juego.service';
import { Juego } from '../../models/juego.model';


@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css'
})
export class CatalogoComponent implements OnInit {

 juegos: Juego[] = [];

  constructor(
  private juegoService: JuegoService,
  private carrito: CarritoService
) {}


ngOnInit(): void {
  this.juegoService.getJuegos().subscribe({
    next: (data) => {
      console.log('Juegos cargados:', data);
      this.juegos = data;
    },
    error: (err) => console.error(err)
  });
}

  // Este método es el que pide el HTML con variable
  agregar(j: Juego): void {
  this.carrito.agregarProducto(j);
  alert(`${j.nombre} agregado al carrito`);
}
}
