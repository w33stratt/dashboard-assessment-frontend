import { Component, OnInit } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faChevronDown, faRightFromBracket, faChevronUp } from '@fortawesome/free-solid-svg-icons';
import { BreadcrumbComponent } from '../breadcrumb/breadcrumb.component';
import { Confirmable } from '../../../core/decorators/confirmable.decorator';
import { KeycloakService } from 'keycloak-angular';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { LocalServiceConst } from '../../consts/local-storage.const';
import { LocalStorageDto } from '../../../core/dtos/local-storage.dto';
import { UserSoeDto } from '../../../core/dtos/user-soe.dto';
import { roles } from '../../consts/roles.const';
import { RemoveSpecialCharacterPipe } from '../../pipes/remove-special-character.pipe';

@Component({
  selector: 'app-headerbar',
  standalone: true,
  imports: [FontAwesomeModule, BreadcrumbComponent, RemoveSpecialCharacterPipe],
  templateUrl: './headerbar.component.html',
  styleUrl: './headerbar.component.css'
})
export class HeaderbarComponent implements OnInit {

  faChevronDown = faChevronDown;
  faRightFromBracket = faRightFromBracket;
  faChevronUp = faChevronUp;

  isLogoutActive: boolean = false;
  isListRolesActive: boolean = false;
  userInfo: UserSoeDto = <UserSoeDto>{};
  role: string = '';
  listUserRoles: Array<string> = [];

  constructor(
    private readonly keycloakService: KeycloakService,
    private readonly localStorageService: LocalStorageService,
  ) { }

  ngOnInit(): void {
    this.initData();
  }

  initData(): void {
    this.getUserInfoFromLocalStorage();
    this.getRoleKeycloak();
    this.getRoleFromLocalStorage();
  }

  getUserInfoFromLocalStorage(): void {
    const userInfoResult = {
      ...this.localStorageService.getData(LocalServiceConst.USER_INFO),
    } as unknown as LocalStorageDto;
    if (userInfoResult.result) this.userInfo = JSON.parse(userInfoResult.result);
  }

  getRoleFromLocalStorage(): void {
    const roleResult = {
      ...this.localStorageService.getData(LocalServiceConst.ROLE),
    } as unknown as LocalStorageDto;
    if (roleResult.result) this.role = roleResult.result.toUpperCase();
  }

  getRoleKeycloak(): void {
    this.listUserRoles = this.keycloakService.getUserRoles();
    const activeRole = roles;
    // FILTERING ROLE
    this.listUserRoles = this.listUserRoles.filter(v => activeRole.includes(v)).map(v => v.toUpperCase());
  }

  clearStorage(): void {
    localStorage.clear();
  }

  toggleListRoles(): void {
    this.isListRolesActive = !this.isListRolesActive;
  }

  closeListRoles(): void {
    setTimeout(() => {
      this.isListRolesActive = false;
    }, 300);
  }

  toggleLogout(): void {
    this.isLogoutActive = !this.isLogoutActive;
  }

  closeLogout(): void {
    setTimeout(() => {
      this.isLogoutActive = false;
    }, 300);
  }

  logout(): void {
    this.doLogout();
  }

  @Confirmable({
    title: 'Logout Confirmation',
    html: 'Are you sure you want to logout?',
    icon: 'question',
  })
  doLogout(): void {
    this.clearStorage();
    this.keycloakService.logout();
  }

  onRoleSelected(role: string): void {
    this.isListRolesActive = false;
    this.localStorageService.saveData(LocalServiceConst.ROLE, role.toLocaleLowerCase());
    this.role = role;
    
    location.reload();
    location.replace('/');
  }
}
