import { Component, Input } from '@angular/core';
import { AbstractControl, FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-date',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './input-date.component.html',
  styleUrl: './input-date.component.css'
})
export class InputDateComponent {

  @Input() label: string = '';
  @Input() id: string = '';
  @Input() placeholder: string = '';
  @Input() isRequired: boolean = false;
  @Input() isDisabled: boolean = false;
  @Input() abstractControl: AbstractControl | undefined;
  
  control: FormControl = new FormControl(null);

  ngOnInit(): void {
    this.control = this.abstractControl as FormControl;
  }
}
