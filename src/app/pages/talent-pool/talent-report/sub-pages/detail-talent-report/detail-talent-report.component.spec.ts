import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailTalentReportComponent } from './detail-talent-report.component';

describe('DetailTalentReportComponent', () => {
  let component: DetailTalentReportComponent;
  let fixture: ComponentFixture<DetailTalentReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailTalentReportComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DetailTalentReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
