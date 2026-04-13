import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Event, NavigationEnd, Router, RouterModule } from '@angular/router';
import {
  faChevronUp,
  faChevronDown,
  faArrowRight,
  faBookOpen,
  faCircleInfo,
  faBorderAll,
  faBowlingBall,
} from '@fortawesome/free-solid-svg-icons';
import {
  FontAwesomeModule,
  IconDefinition,
} from '@fortawesome/angular-fontawesome';
import { filter, tap } from 'rxjs';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { LocalStorageDto } from '../../../core/dtos/local-storage.dto';
import { LocalServiceConst } from '../../consts/local-storage.const';

type SidebarData = {
  path?: string;
  title: string;
  icon: IconDefinition;
  isSubMenuActive?: boolean;
  roles: Array<string>;
  subMenu?: Array<SubMenu>;
};
type SubMenu = {
  path: string;
  title: string;
  roles: Array<string>;
};

const sidebarData: Array<SidebarData> = [
  {
    title: 'Talent Pool',
    icon: faBowlingBall,
    isSubMenuActive: false,
    roles: ['ADMIN', 'ASSESSOR_QC', 'ASSESSOR'],
    subMenu: [
      {
        path: '/talent-report',
        title: 'Talent Report',
        roles: ['ADMIN'],
      },
      {
        path: '/launch-assessment',
        title: 'Launch Assessment',
        roles: ['ADMIN'],
      },
      {
        path: '/draft-assessment',
        title: 'Draft Assessment',
        roles: ['ADMIN'],
      },
      {
        path: '/need-correction',
        title: 'Need Correction',
        roles: ['ADMIN', 'ASSESSOR', 'ASSESSOR_QC'],
      },
      {
        path: '/draft-correction',
        title: 'Draft Correction',
        roles: ['ASSESSOR', 'ASSESSOR_QC'],
      },
    ],
  },
  {
    path: '/talent-pool',
    title: 'Talent Pool',
    icon: faBowlingBall,
    roles: ['USER', 'MANAGER', 'SM', 'VP', 'HCBP', 'PDCA', 'DIREKSI'],
  },
  {
    path: '/guidance',
    title: 'Guidance Application',
    icon: faBookOpen,
    roles: [
      'ADMIN',
      'ASSESSOR_QC',
      'ASSESSOR',
      'USER',
      'MANAGER',
      'SM',
      'VP',
      'HCBP',
      'PDCA',
      'DIREKSI',
    ],
  },
  {
    path: '/feedback',
    title: 'Feedback Application',
    icon: faCircleInfo,
    roles: [
      'ADMIN',
      'ASSESSOR_QC',
      'ASSESSOR',
      'USER',
      'MANAGER',
      'SM',
      'VP',
      'HCBP',
      'PDCA',
      'DIREKSI',
    ],
  },
  {
    title: 'Master Data',
    icon: faBorderAll,
    isSubMenuActive: false,
    roles: ['ADMIN'],
    subMenu: [
      {
        path: '/aspect',
        title: 'Aspect',
        roles: ['ADMIN'],
      },
      {
        path: '/cluster-competency',
        title: 'Cluster Competency',
        roles: ['ADMIN'],
      },
      {
        path: '/competency',
        title: 'Competency',
        roles: ['ADMIN'],
      },
      {
        path: '/recommendation',
        title: 'Recommendation',
        roles: ['ADMIN'],
      },
      {
        path: '/min-max-score',
        title: 'Min - Max Score',
        roles: ['ADMIN'],
      },
      {
        path: '/jabatan',
        title: 'Jabatan',
        roles: ['ADMIN'],
      },
      {
        path: '/manga-category',
        title: 'Manga Category',
        roles: ['ADMIN'],
      },
    ],
  },
];

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule, CommonModule, FontAwesomeModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent implements OnInit {
  faChevronUp = faChevronUp;
  faChevronDown = faChevronDown;
  faArrowRight = faArrowRight;

  sidebarData: Array<SidebarData> = sidebarData;
  currentUrl: string = '';
  role: string = '';

  constructor(
    private readonly router: Router,
    private readonly localStorageService: LocalStorageService
  ) {}

  ngOnInit(): void {
    this.getRoleFromLocalStorage();

    if (!this.role) this.getRoleUntilSuccess();

    this.router.events
      .pipe(
        filter((event: Event) => event instanceof NavigationEnd),
        tap((val: any) => (this.currentUrl = val.url))
      )
      .subscribe();
  }

  subMenuActive(subMenu: Array<SubMenu>, url: string): boolean {
    const pathSubMenu: Array<string> = subMenu.map(
      (item: SubMenu) => item.path
    );
    const urlArray: Array<string> = url.split('/');
    const currentUrl: string = '/' + urlArray[1];

    return pathSubMenu.includes(currentUrl);
  }

  resetSubMenuActive(): void {
    this.sidebarData = this.sidebarData.map((item: SidebarData) => {
      if (item.isSubMenuActive) {
        return {
          ...item,
          isSubMenuActive: false,
        };
      }

      return item;
    });
  }

  getRoleFromLocalStorage(): void {
    const roleResult = {
      ...this.localStorageService.getData(LocalServiceConst.ROLE),
    } as unknown as LocalStorageDto;
    if (roleResult.result) this.role = roleResult.result.toUpperCase();
  }

  getRoleUntilSuccess(): void {
    this.getRoleFromLocalStorage();
    if (!this.role) {
      setTimeout(() => {
        this.getRoleUntilSuccess();
      }, 500);
    }
  }
}
