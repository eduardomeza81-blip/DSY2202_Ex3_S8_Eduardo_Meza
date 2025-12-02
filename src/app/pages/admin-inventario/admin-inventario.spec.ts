import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminInventarioComponent } from './admin-inventario';

describe('AdminInventarioComponent', () => {
  let component: AdminInventarioComponent;
  let fixture: ComponentFixture<AdminInventarioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminInventarioComponent]   // standalone
    }).compileComponents();

    fixture = TestBed.createComponent(AdminInventarioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debe crearse correctamente', () => {
    expect(component).toBeTruthy();
  });
});
