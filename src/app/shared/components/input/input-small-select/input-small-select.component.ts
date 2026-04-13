import { Component, Input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgSelectModule } from '@ng-select/ng-select';
import { DropdownDto } from '../../../../core/dtos/dropdown.dto';
import { AbstractControl, FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-small-select',
  standalone: true,
  imports: [FontAwesomeModule, NgSelectModule, ReactiveFormsModule],
  templateUrl: './input-small-select.component.html',
  styleUrl: './input-small-select.component.css'
})
export class InputSmallSelectComponent {
  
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
