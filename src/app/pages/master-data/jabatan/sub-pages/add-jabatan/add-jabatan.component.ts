import { Component } from '@angular/core';
import { HeaderbarComponent } from '../../../../../shared/components/headerbar/headerbar.component';
import { JabatanFormComponent } from '../../components/jabatan-form/jabatan-form.component';

@Component({
  selector: 'app-add-jabatan',
  standalone: true,
  imports: [HeaderbarComponent, JabatanFormComponent],
  templateUrl: './add-jabatan.component.html',
  styleUrl: './add-jabatan.component.css',
})
export class AddJabatanComponent {}
