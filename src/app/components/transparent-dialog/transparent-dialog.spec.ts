import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransparentDialog } from './transparent-dialog';

describe('TransparentDialog', () => {
  let component: TransparentDialog;
  let fixture: ComponentFixture<TransparentDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransparentDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(TransparentDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
