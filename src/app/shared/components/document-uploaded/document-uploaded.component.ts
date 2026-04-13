import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEye } from '@fortawesome/free-solid-svg-icons';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-document-uploaded',
  standalone: true,
  imports: [FontAwesomeModule, CommonModule],
  templateUrl: './document-uploaded.component.html',
  styleUrl: './document-uploaded.component.css',
})
export class DocumentUploadedComponent {
  @Input() documentName: string = '';
  @Input() uploadDate: string = '';
  @Input() uploadBy: string = '';
  @Input() isShowTitle: boolean = true;
  @Input() profilePictureUrl: string = '';

  faEye = faEye;

  readonly BASE_API_URL: string = environment.BASE_API_URL;
}
