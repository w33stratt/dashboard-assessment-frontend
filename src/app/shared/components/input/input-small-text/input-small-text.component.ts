import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { AbstractControl, FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-small-text',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './input-small-text.component.html',
  styleUrl: './input-small-text.component.css'
})
export class InputSmallTextComponent {

  @Input() isDisabled: boolean = false;
  @Input() isCircle: boolean = false;
  @Input() isShowColor: boolean = false;
  @Input() color: string = '';
  @Input() abstractControl: AbstractControl | undefined;
  
  control: FormControl = new FormControl();

  ngOnInit(): void {
    this.control = this.abstractControl as FormControl;
  }
}
