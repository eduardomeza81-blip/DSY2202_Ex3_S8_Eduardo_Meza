import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminJuegos } from './admin-juegos';

describe('AdminJuegos', () => {
  let component: AdminJuegos;
  let fixture: ComponentFixture<AdminJuegos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminJuegos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminJuegos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
