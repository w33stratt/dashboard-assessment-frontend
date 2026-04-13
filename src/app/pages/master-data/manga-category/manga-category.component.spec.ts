import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MangaCategoryComponent } from './manga-category.component';

describe('MangaCategoryComponent', () => {
  let component: MangaCategoryComponent;
  let fixture: ComponentFixture<MangaCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MangaCategoryComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MangaCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
