import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailNeedCorrectionComponent } from './detail-need-correction.component';

describe('DetailNeedCorrectionComponent', () => {
  let component: DetailNeedCorrectionComponent;
  let fixture: ComponentFixture<DetailNeedCorrectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailNeedCorrectionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DetailNeedCorrectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
