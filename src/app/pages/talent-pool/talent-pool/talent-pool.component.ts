import { Component, OnDestroy, OnInit } from '@angular/core';
import { LocalServiceConst } from '../../../shared/consts/local-storage.const';
import { LocalStorageDto } from '../../../core/dtos/local-storage.dto';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { Subject } from 'rxjs';
import { TalentReportComponent } from '../talent-report/talent-report.component';
import { DetailTalentReportComponent } from '../talent-report/sub-pages/detail-talent-report/detail-talent-report.component';

@Component({
  selector: 'app-talent-pool',
  standalone: true,
  imports: [TalentReportComponent, DetailTalentReportComponent],
  templateUrl: './talent-pool.component.html',
  styleUrl: './talent-pool.component.css'
})
export class TalentPoolComponent implements OnInit, OnDestroy {

  private unsubscribe$: Subject<void> = new Subject<void>();

  role: string = '';

  constructor(
    private readonly localStorageService: LocalStorageService,
  ) {}

  ngOnInit(): void {
    this.initData();
  }

  initData(): void {
    this.getRoleFromLocalStorage();
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  getRoleFromLocalStorage(): void {
    const roleResult = {
      ...this.localStorageService.getData(LocalServiceConst.ROLE),
    } as unknown as LocalStorageDto;
    if (roleResult.result) this.role = roleResult.result.toUpperCase();
  }
}
