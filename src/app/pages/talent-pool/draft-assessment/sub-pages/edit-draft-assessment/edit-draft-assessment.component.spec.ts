import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDraftAssessmentComponent } from './edit-draft-assessment.component';

describe('EditDraftAssessmentComponent', () => {
  let component: EditDraftAssessmentComponent;
  let fixture: ComponentFixture<EditDraftAssessmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditDraftAssessmentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditDraftAssessmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
