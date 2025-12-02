import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class CarritoService {

  private items: Product[] = [];

  getProductos(): Product[] {
    return this.items;
  }

  agregarProducto(producto: Product) {
    this.items.push(producto);
  }

  eliminarProducto(id: number) {
    this.items = this.items.filter(p => p.id !== id);
  }

  vaciarCarrito() {
    this.items = [];
  }

  total(): number {
    return this.items.reduce((acc, item) => acc + item.precio, 0);
  }
}