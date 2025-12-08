import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';        // 👈 agrega esto
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private url = '/data/juego.json';

  constructor(private http: HttpClient) {}

  getProductos(): Observable<Product[]> {
    return this.http.get<Product[]>(this.url);
  }

  //  Esto es nuevo para  obtener un producto por id desde el mismo Json
  getById(id: number): Observable<Product | undefined> {
    return this.getProductos().pipe(
      map((productos) => productos.find(p => p.id === id))
    );
  }
}
