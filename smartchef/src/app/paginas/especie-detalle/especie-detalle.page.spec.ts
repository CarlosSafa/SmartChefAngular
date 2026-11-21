import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EspecieDetallePage } from './especie-detalle.page';

describe('EspecieDetallePage', () => {
  let component: EspecieDetallePage;
  let fixture: ComponentFixture<EspecieDetallePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EspecieDetallePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
