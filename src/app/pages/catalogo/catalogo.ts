import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CarritoService } from '../../services/carrito.service';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css'
})
export class CatalogoComponent {

  productos: Product[] = [];

  constructor(
    private carrito: CarritoService,
    private productService: ProductService
  ) {
    this.productos = this.productService.getAll();
  }

  agregar(item: Product) {
    this.carrito.agregarProducto(item);
    alert(item.nombre + ' agregado al carrito');
  }
}
