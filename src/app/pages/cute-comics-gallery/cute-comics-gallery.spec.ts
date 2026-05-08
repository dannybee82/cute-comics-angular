import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CuteComicsGallery } from './cute-comics-gallery';

describe('CuteComicsGallery', () => {
  let component: CuteComicsGallery;
  let fixture: ComponentFixture<CuteComicsGallery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CuteComicsGallery],
    }).compileComponents();

    fixture = TestBed.createComponent(CuteComicsGallery);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
