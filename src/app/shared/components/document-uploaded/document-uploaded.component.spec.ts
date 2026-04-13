import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentUploadedComponent } from './document-uploaded.component';

describe('DocumentUploadedComponent', () => {
  let component: DocumentUploadedComponent;
  let fixture: ComponentFixture<DocumentUploadedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocumentUploadedComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DocumentUploadedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
