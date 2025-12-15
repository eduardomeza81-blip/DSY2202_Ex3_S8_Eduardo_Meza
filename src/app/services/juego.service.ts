import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Juego } from '../models/juego.model';

@Injectable({
  providedIn: 'root',
})
export class JuegoService {
  private apiUrl = '/data/juego.json';

  private juegosCache: Juego[] = [];
  private cacheCargado = false;

  constructor(private http: HttpClient) {}

  getJuegos(): Observable<Juego[]> {
    if (this.cacheCargado) {
      return new Observable<Juego[]>((observer) => {
        observer.next(this.juegosCache);
        observer.complete();
      });
    }

    return this.http.get<Juego[]>(this.apiUrl).pipe(
      map((juegos) => {
        this.juegosCache = juegos;
        this.cacheCargado = true;
        return this.juegosCache;
      })
    );
  }

  crearJuego(juego: Omit<Juego, 'id'>): Observable<Juego> {
    const nuevo: Juego = {
      ...juego,
      id: this.juegosCache.length
        ? Math.max(...this.juegosCache.map((j) => j.id)) + 1
        : 1,
    };

    this.juegosCache.push(nuevo);

    return new Observable<Juego>((observer) => {
      observer.next(nuevo);
      observer.complete();
    });
  }

  actualizarJuego(juego: Juego): Observable<Juego> {
    const index = this.juegosCache.findIndex((j) => j.id === juego.id);
    if (index !== -1) this.juegosCache[index] = { ...juego };

    return new Observable<Juego>((observer) => {
      observer.next(juego);
      observer.complete();
    });
  }

  eliminarJuego(id: number): Observable<void> {
    this.juegosCache = this.juegosCache.filter((j) => j.id !== id);

    return new Observable<void>((observer) => {
      observer.next();
      observer.complete();
    });
  }
}
