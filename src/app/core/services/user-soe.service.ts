import { Injectable } from '@angular/core';
import { HttpService } from './http.service';
import { lastValueFrom, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { UserSoeDto } from '../dtos/user-soe.dto';
import { LocalStorageService } from './local-storage.service';
import { LocalServiceConst } from '../../shared/consts/local-storage.const';
import { LocalStorageDto } from '../dtos/local-storage.dto';
import { KeycloakService } from 'keycloak-angular';

export interface UnitResponse {
  body: Array<{ unit: string }>;
}

export interface EmployeeResponse {
  body: {
    data: Array<UserSoeDto>;
  };
}

interface ResponseSoe {
  body: UserSoeDto,
  headers: {
    personalNumber: string;
    status: string;
  };
  message: string;
  time: Date;
}

@Injectable({
  providedIn: 'root'
})
export class UserSoeService extends HttpService {
             
  constructor(
    private readonly keycloakService: KeycloakService,
    private readonly localStorageService: LocalStorageService,
  ) {
    super();
  }

  async getUserInfo(personalNumber?: string): Promise<UserSoeDto | null> {
    if (!personalNumber) personalNumber = this.keycloakService.getUsername();

    const request = this.get(
      environment.SOE_V2_API_URL + '/employee/' + personalNumber
    );

    const response = await lastValueFrom(request) as ResponseSoe;

    if (!response) {
      return null;
    }

    const result = response.body;
    

    return result;
  }

  getUnitByDinas(dinas: string): Observable<UnitResponse> {
    return this.get<UnitResponse>(
      environment.SOE_V2_API_URL + '/unit/pattern?unit_pattern=' + dinas
    );
  }

  getEmployeeByUnit(unit: string): Observable<EmployeeResponse> {
    return this.get<EmployeeResponse>(
      environment.SOE_V2_API_URL + '/employee?searchByUnit=' + unit + '&perPage=1000&page=1'
    ); 
  }

  getUserInfoFromLocalStorage(): UserSoeDto | null {
    if (localStorage.getItem(LocalServiceConst.USER_INFO)){
      return JSON.parse(
        this.localStorageService.getData(
          LocalServiceConst.USER_INFO
        ) as unknown as string
      ) as UserSoeDto;
    } else {
      return null;
    }
  }

  getRoleFromLocalStorage(): string | null {
    if (localStorage.getItem(LocalServiceConst.ROLE)){
      const object = this.localStorageService.getData(
        LocalServiceConst.ROLE
      ) as unknown as LocalStorageDto;
      return object.result;
    } else {
      return null;
    }
  }
}