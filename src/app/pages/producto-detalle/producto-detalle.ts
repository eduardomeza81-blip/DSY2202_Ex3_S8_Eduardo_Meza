import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-producto-detalle',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './producto-detalle.html',
  styleUrl: './producto-detalle.css'
})
export class ProductoDetalleComponent {

  producto?: Product;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private carrito: CarritoService
  ) {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? Number(idParam) : 0;
    this.producto = this.productService.getById(id);
  }

  agregarAlCarrito() {
    if (!this.producto) return;
    this.carrito.agregarProducto(this.producto);
    alert(this.producto.nombre + ' agregado al carrito');
  }
}
