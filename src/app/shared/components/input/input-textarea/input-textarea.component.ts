import { Component, Input } from '@angular/core';
import { AbstractControl, FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-textarea',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './input-textarea.component.html',
  styleUrl: './input-textarea.component.css'
})
export class InputTextareaComponent {
  @Input() label: string = '';
  @Input() id: string = '';
  @Input() placeholder: string = '';
  @Input() isRequired: boolean = false;
  @Input() isDisabled: boolean = false;
  @Input() rows: number = 3;
  @Input() cols : number = 0;
  @Input() abstractControl: AbstractControl | undefined;
  
  control: FormControl = new FormControl('');

  ngOnInit(): void {
    this.control = this.abstractControl as FormControl;
  }
}
