import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-recuperar',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './recuperar.html',
  styleUrl: './recuperar.css'
})
export class RecuperarComponent {

  formRecuperar: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {
    this.formRecuperar = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  get f() {
    return this.formRecuperar.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.formRecuperar.invalid) {
      this.formRecuperar.markAllAsTouched();
      return;
    }

    console.log('Recuperar contraseña', this.formRecuperar.value);
    alert('Se ha enviado un correo de recuperación (simulado).');
  }
}
