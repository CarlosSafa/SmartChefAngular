import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AcuarioDetallePage } from './acuario-detalle.page';

describe('AcuarioDetallePage', () => {
  let component: AcuarioDetallePage;
  let fixture: ComponentFixture<AcuarioDetallePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AcuarioDetallePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
