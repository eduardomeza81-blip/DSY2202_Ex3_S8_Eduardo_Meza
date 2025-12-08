import { Component, OnInit } from '@angular/core';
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
export class CatalogoComponent implements OnInit {

  productos: Product[] = [];

  constructor(
    private productService: ProductService,
    private carrito: CarritoService
  ) {}

  ngOnInit(): void {
    this.productService.getProductos().subscribe(data => {
      this.productos = data;
      console.log('Productos cargados desde JSON:', data);
    });
  }

  // Este método es el que pide el HTML con variable
  agregar(p: Product): void {
    this.carrito.agregarProducto(p);
    alert(`${p.nombre} agregado al carrito`);
  }
}
