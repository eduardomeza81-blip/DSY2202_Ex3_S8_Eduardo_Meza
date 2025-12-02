import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  AbstractControl,
  ValidationErrors,
  ReactiveFormsModule
} from '@angular/forms';

function passwordFuerte(control: AbstractControl): ValidationErrors | null {
  const value = control.value as string;
  if (!value) return null;

  const mayus = /[A-Z]/.test(value);
  const minus = /[a-z]/.test(value);
  const num = /[0-9]/.test(value);
  const simb = /[^A-Za-z0-9]/.test(value);

  return mayus && minus && num && simb ? null : { passwordFuerte: true };
}

function mismasPasswords(group: AbstractControl): ValidationErrors | null {
  const pass1 = group.get('password')?.value;
  const pass2 = group.get('password2')?.value;
  if (!pass1 || !pass2) return null;
  return pass1 === pass2 ? null : { noCoinciden: true };
}

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css'
})
export class RegistroComponent {

  formRegistro: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {
    this.formRegistro = this.fb.group(
      {
        nombre: ['', [Validators.required, Validators.minLength(2)]],
        apellido: ['', [Validators.required, Validators.minLength(2)]],
        email: ['', [Validators.required, Validators.email]],
        password: [
          '',
          [
            Validators.required,
            Validators.minLength(8),
            Validators.maxLength(20),
            passwordFuerte
          ]
        ],
        password2: ['', Validators.required],
        rol: ['', Validators.required] // cliente / admin
      },
      { validators: mismasPasswords }
    );
  }

  get f() {
    return this.formRegistro.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.formRegistro.invalid) {
      this.formRegistro.markAllAsTouched();
      return;
    }

    console.log('Registro OK', this.formRegistro.value);
    alert('Usuario registrado (simulado)');
  }
}
