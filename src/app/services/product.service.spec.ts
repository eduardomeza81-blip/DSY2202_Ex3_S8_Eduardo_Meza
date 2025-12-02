import { TestBed } from '@angular/core/testing';
import { ProductService } from './product.service';

describe('ProductService', () => {
  let service: ProductService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductService);
  });

  it('debe encontrar un producto por id', () => {
    const lista = service.getAll();
    expect(lista.length).toBeGreaterThan(0);

    const primero = lista[0];
    const encontrado = service.getById(primero.id);

    expect(encontrado).toBeTruthy();
    expect(encontrado?.id).toBe(primero.id);
  });
});
