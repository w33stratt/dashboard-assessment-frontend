import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-button-link',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './button-link.component.html',
  styleUrl: './button-link.component.css'
})
export class ButtonLinkComponent {

  @Input() label: string = '';
  @Input() id: string = '';
  @Input() isFull: boolean = false;
  @Input() isDisabled: boolean = false;
  @Input() href: string = '';

  @Input() type: string = '';
}
