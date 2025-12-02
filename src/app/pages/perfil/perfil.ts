import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css'
})
export class PerfilComponent {

  formPerfil: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {
    this.formPerfil = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      apellido: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  get f() {
    return this.formPerfil.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.formPerfil.invalid) {
      this.formPerfil.markAllAsTouched();
      return;
    }

    console.log('Perfil actualizado', this.formPerfil.value);
    alert('Perfil actualizado (simulado).');
  }
}
