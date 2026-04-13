import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { AssessmentTrackDto } from '../../../core/dtos/assessment-track.dto';
import { RemoveSpecialCharacterPipe } from '../../pipes/remove-special-character.pipe';

@Component({
  selector: 'app-tracking-assessment',
  standalone: true,
  imports: [CommonModule, RemoveSpecialCharacterPipe],
  templateUrl: './tracking-assessment.component.html',
  styleUrl: './tracking-assessment.component.css',
})
export class TrackingAssessmentComponent {
  @Input() data: AssessmentTrackDto = <AssessmentTrackDto>{} ;
  @Input() isShowTitle: boolean = true;
}
