import { Component, OnInit } from '@angular/core';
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
export class ProductoDetalleComponent implements OnInit {

  producto?: Product;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private carrito: CarritoService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? Number(idParam) : 0;

    // Ahora el getById devuelve un Observable por el archivo json
    this.productService.getById(id).subscribe(prod => {
      this.producto = prod;
      console.log('Detalle cargado desde JSON:', prod);
    });
  }

  agregarAlCarrito() {
    if (!this.producto) return;
    this.carrito.agregarProducto(this.producto);
    alert(this.producto.nombre + ' agregado al carrito');
  }
}
