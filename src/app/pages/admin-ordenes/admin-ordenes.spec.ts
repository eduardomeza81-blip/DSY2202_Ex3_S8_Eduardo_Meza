import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminOrdenesComponent } from './admin-ordenes';

describe('AdminOrdenesComponent', () => {
  let component: AdminOrdenesComponent;
  let fixture: ComponentFixture<AdminOrdenesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminOrdenesComponent]   // standalone
    }).compileComponents();

    fixture = TestBed.createComponent(AdminOrdenesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debe crearse correctamente', () => {
    expect(component).toBeTruthy();
  });
});
