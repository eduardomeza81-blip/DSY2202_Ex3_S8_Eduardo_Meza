import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private productos: Product[] = [
    {
      id: 1,
      nombre: 'Catann',
      descripcion: 'Juego clásico de estrategia para 3-4 jugadores.',
      precio: 25990,
      imagen: 'img/1.jpeg'
    },
    {
      id: 2,
      nombre: 'Dixit',
      descripcion: 'Juego de cartas ilustradas y narración creativa.',
      precio: 21990,
      imagen: 'img/dos.png'
    },
    {
      id: 3,
      nombre: 'Carcassonne',
      descripcion: 'Construcción de caminos, ciudades y campos.',
      precio: 18990,
      imagen: 'img/tres.jpeg'
    }
  ];

  getAll(): Product[] {
    return this.productos;
  }

  getById(id: number): Product | undefined {
    return this.productos.find(p => p.id === id);
  }
}
