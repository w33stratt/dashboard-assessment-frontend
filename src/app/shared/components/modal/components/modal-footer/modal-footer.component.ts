import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-modal-footer',
  standalone: true,
  imports: [],
  templateUrl: './modal-footer.component.html',
  styleUrl: './modal-footer.component.css'
})
export class ModalFooterComponent {

  @Input() gridCols: string = 'grid-cols-2';
}
