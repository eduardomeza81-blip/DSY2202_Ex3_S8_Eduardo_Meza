import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegistroComponent } from './registro';

describe('RegistroComponent', () => {
  let component: RegistroComponent;
  let fixture: ComponentFixture<RegistroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(RegistroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debe marcar error cuando las contraseñas no coinciden', () => {
    component.formRegistro.setValue({
      nombre: 'Eduardo',
      apellido: 'Meza',
      email: 'eduardo@duoc.cl',
      password: 'Abcde123*',
      password2: 'Diferente123*',
      rol: 'cliente'
    });

    component.formRegistro.updateValueAndValidity();

    expect(component.formRegistro.errors?.['noCoinciden']).toBeTruthy();
  });
});
