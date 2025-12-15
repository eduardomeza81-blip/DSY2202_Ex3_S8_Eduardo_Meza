import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { JuegoService } from '../../services/juego.service';
import { Juego } from '../../models/juego.model';

@Component({
  selector: 'app-admin-juegos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admin-juegos.component.html',
  styleUrl: './admin-juegos.component.css',
})
export class AdminJuegosComponent implements OnInit {
  juegos: Juego[] = [];
  form!: FormGroup;
  editando = false;

  constructor(private fb: FormBuilder, private juegoService: JuegoService) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      id: [null],
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      descripcion: ['', [Validators.required, Validators.minLength(5)]],
      precio: [0, [Validators.required, Validators.min(0)]],
      imagen: ['', Validators.required],
    });

    this.cargar();
  }

  cargar(): void {
    this.juegoService.getJuegos().subscribe((data) => (this.juegos = data));
  }

  seleccionar(j: Juego): void {
    this.editando = true;
    this.form.patchValue(j);
  }

  limpiar(): void {
    this.editando = false;
    this.form.reset({ precio: 0 });
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.value as Juego;

    if (this.editando) {
      this.juegoService.actualizarJuego(value).subscribe((upd) => {
        const idx = this.juegos.findIndex((x) => x.id === upd.id);
        if (idx !== -1) this.juegos[idx] = upd;
        this.limpiar();
      });
    } else {
      const { id, ...sinId } = value;
      this.juegoService.crearJuego(sinId).subscribe((nuevo) => {
        this.juegos.push(nuevo);
        this.limpiar();
      });
    }
  }

  eliminar(j: Juego): void {
    if (!confirm(`¿Eliminar "${j.nombre}"?`)) return;

    this.juegoService.eliminarJuego(j.id).subscribe(() => {
      this.juegos = this.juegos.filter((x) => x.id !== j.id);
      if (this.editando && this.form.value.id === j.id) this.limpiar();
    });
  }

  // Helpers validación
  invalid(campo: string): boolean {
    const c = this.form.get(campo);
    return !!(c && c.touched && c.invalid);
  }
}
