import { Component } from '@angular/core';
import { ButtonComponent } from '../button/button.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { InputSmallSelectComponent } from '../input/input-small-select/input-small-select.component';
import { faTrash } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-assessor-qc-list',
  standalone: true,
  imports: [ButtonComponent, FontAwesomeModule, InputSmallSelectComponent],
  templateUrl: './assessor-qc-list.component.html',
  styleUrl: './assessor-qc-list.component.css',
})
export class AssessorQcListComponent {
  faTrash = faTrash;
  assessorQcList = [{ id: 1, name: '' }];
  aspectData = [
    { id: 1, name: 'Aspect 1' },
    { id: 2, name: 'Aspect 2' },
  ];

  addAssessorQc() {
    this.assessorQcList.push({ id: this.assessorQcList.length + 1, name: '' });
  }

  deleteAssessorQc(item: any) {
    const index = this.assessorQcList.indexOf(item);
    if (index > -1) {
      this.assessorQcList.splice(index, 1);
    }
  }
}
