import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { LocalServiceConst } from '../../consts/local-storage.const';
import { LocalStorageDto } from '../../../core/dtos/local-storage.dto';

@Component({
  selector: 'app-loading-splash',
  standalone: true,
  imports: [],
  templateUrl: './loading-splash.component.html',
  styleUrl: './loading-splash.component.css'
})
export class LoadingSplashComponent implements OnInit {

  role: string = '';

  constructor(
    private readonly localStorageService: LocalStorageService,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.getRoleFromLocalStorage();

    setTimeout(() => {
      if (this.role === 'ADMIN') {
        this.router.navigate(['talent-report']);
      } else if (this.role === 'ASSESSOR' || this.role === 'ASSESSOR_QC') {
        this.router.navigate(['need-correction']);
      } else if (this.role === 'MANAGER' || this.role === 'SM' || this.role === 'PDCA' || this.role === 'HCBP' || this.role === 'VP' || this.role === 'USER' || this.role === 'DIREKSI') {
        this.router.navigate(['talent-pool']);
      }
    }, 2000);
  }

  getRoleFromLocalStorage(): void {
    const roleResult = {
      ...this.localStorageService.getData(LocalServiceConst.ROLE),
    } as unknown as LocalStorageDto;
    if (roleResult.result) this.role = roleResult.result.toUpperCase();
  }
}
