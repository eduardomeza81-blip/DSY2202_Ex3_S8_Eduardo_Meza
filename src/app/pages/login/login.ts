import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  formLogin: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {
    this.formLogin = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          Validators.maxLength(20)
        ]
      ]
    });
  }

  get f() {
    return this.formLogin.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.formLogin.invalid) {
      this.formLogin.markAllAsTouched();
      return;
    }

    console.log('Login OK', this.formLogin.value);
    alert('Inicio de sesión simulado correctamente');
  }
}
