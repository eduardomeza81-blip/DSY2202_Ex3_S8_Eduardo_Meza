import { TestBed } from '@angular/core/testing';
import { CarritoService } from './carrito.service';
import { Product } from '../models/product';

describe('CarritoService', () => {
  let service: CarritoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CarritoService);
  });

  it('debe agregar un producto y actualizar el total', () => {
    const producto: Product = {
      id: 1,
      nombre: 'Catan',
      descripcion: 'Juego de prueba',
      precio: 10000,
      imagen: ''
    };

    expect(service.getProductos().length).toBe(0);

    service.agregarProducto(producto);

    expect(service.getProductos().length).toBe(1);
    expect(service.total()).toBe(10000);
  });
});
