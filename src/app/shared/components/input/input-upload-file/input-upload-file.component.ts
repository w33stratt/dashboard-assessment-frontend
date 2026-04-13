import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-input-upload-file',
  standalone: true,
  imports: [],
  templateUrl: './input-upload-file.component.html',
  styleUrl: './input-upload-file.component.css'
})
export class InputUploadFileComponent {

  @Input() extension: string = '';

  @Output() onFileChangeEvent: EventEmitter<any> = new EventEmitter<any>();

  onFileChange(event: any): void {
    this.onFileChangeEvent.emit(event);
  }
}
