import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackingAssessmentComponent } from './tracking-assessment.component';

describe('TrackingAssessmentComponent', () => {
  let component: TrackingAssessmentComponent;
  let fixture: ComponentFixture<TrackingAssessmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackingAssessmentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TrackingAssessmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
