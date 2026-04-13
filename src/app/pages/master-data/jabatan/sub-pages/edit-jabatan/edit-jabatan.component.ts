import { Component } from '@angular/core';
import { HeaderbarComponent } from '../../../../../shared/components/headerbar/headerbar.component';
import { JabatanFormComponent } from '../../components/jabatan-form/jabatan-form.component';

@Component({
  selector: 'app-edit-jabatan',
  standalone: true,
  imports: [HeaderbarComponent, JabatanFormComponent],
  templateUrl: './edit-jabatan.component.html',
  styleUrl: './edit-jabatan.component.css',
})
export class EditJabatanComponent {}
