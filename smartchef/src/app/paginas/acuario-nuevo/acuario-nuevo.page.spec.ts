import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AcuarioNuevoPage } from './acuario-nuevo.page';

describe('AcuarioNuevoPage', () => {
  let component: AcuarioNuevoPage;
  let fixture: ComponentFixture<AcuarioNuevoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AcuarioNuevoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
