import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { 
  faChevronRight,
  faHouse,
} from '@fortawesome/free-solid-svg-icons';

interface Parent {
  route: string;
  label: string;
}

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [FontAwesomeModule, RouterLink],
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.css'
})
export class BreadcrumbComponent implements OnInit {
  
  faChevronRight = faChevronRight;
  faHouse = faHouse;

  label: string = '';
  parents: Array<Parent> = [];

  constructor(
    private readonly activatedRoute: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    this.label = this.activatedRoute.snapshot.data['breadcrumb'].label;
    this.parents = this.activatedRoute.snapshot.data['breadcrumb']['parents'];
  }

}
