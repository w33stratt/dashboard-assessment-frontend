import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssessorQcListComponent } from './assessor-qc-list.component';

describe('AssessorQcListComponent', () => {
  let component: AssessorQcListComponent;
  let fixture: ComponentFixture<AssessorQcListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssessorQcListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AssessorQcListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
