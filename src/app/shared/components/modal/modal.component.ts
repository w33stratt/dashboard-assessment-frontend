import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faXmark
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [FontAwesomeModule],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css'
})
export class ModalComponent {

  @Input() title: string = '';
  @Input() isCloseIconActive: boolean = false;

  @Output() closeModalEvent: EventEmitter<boolean> = new EventEmitter();

  faXmark = faXmark;

  closeModal(): void {
    this.closeModalEvent.emit();
  }
}
