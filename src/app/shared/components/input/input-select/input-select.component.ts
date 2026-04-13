import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { AbstractControl, FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgSelectModule } from '@ng-select/ng-select';
import { DropdownDto } from '../../../../core/dtos/dropdown.dto';

@Component({
  selector: 'app-input-select',
  standalone: true,
  imports: [FontAwesomeModule, NgSelectModule, FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './input-select.component.html',
  styleUrl: './input-select.component.css',
})
export class InputSelectComponent {
  @Input() label: string = '';
  @Input() id: string = '';
  @Input() isRequired: boolean = false;
  @Input() data: Array<DropdownDto> = [];
  @Input() isDisabled: boolean = false;

  @Input() abstractControl: AbstractControl | undefined;

  control: FormControl = new FormControl(null);

  ngOnInit(): void {
    this.control = this.abstractControl as FormControl;
  }
}
