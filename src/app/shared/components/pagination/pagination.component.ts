import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  faChevronDown,
  faArrowLeft,
  faArrowRight,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { MetaDto } from '../../../core/dtos/pagination.dto';
import { PaginationParamsDto } from '../../../core/dtos/pagination-params.dto';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [
    FontAwesomeModule
  ],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.css'
})
export class PaginationComponent {

  @Input() meta: MetaDto = <MetaDto>{};

  @Output() getDataEvent: EventEmitter<PaginationParamsDto> = new EventEmitter();

  faArrowLeft = faArrowLeft;
  faArrowRight = faArrowRight;
  faChevronDown = faChevronDown;

  isSelectRowActive: boolean = false;

  constructor() {}

  onPageChange(page: number, size: number): void {
    this.getDataEvent.emit({ page, size });
  }

  toggleSelectRow(): void {
    this.isSelectRowActive = !this.isSelectRowActive;
  }

  handleLimit(limit: number): void {
    this.getDataEvent.emit({ 
      page: 1, 
      size: limit
    });
    this.isSelectRowActive = false;
  }

  onSelectPage(page: number): void {
    this.getDataEvent.emit({ 
      page: page, 
      size: this.meta.perPage
    });
  }
}
