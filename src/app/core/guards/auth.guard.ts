import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateChild,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { KeycloakAuthGuard, KeycloakService } from 'keycloak-angular';
import { Observable } from 'rxjs';
import { UserSoeService } from '../services/user-soe.service';
import { LocalStorageService } from '../services/local-storage.service';
import { LocalServiceConst } from '../../shared/consts/local-storage.const';
import { roles } from '../../shared/consts/roles.const';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard extends KeycloakAuthGuard implements CanActivateChild {

  constructor(
    protected override readonly router: Router,
    protected readonly keycloak: KeycloakService,
    private readonly userSoeService: UserSoeService,
    private readonly localStorageService: LocalStorageService,
  ) {
    super(router, keycloak);
  }

  canActivateChild(childRoute: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree | Promise<boolean | UrlTree> | Observable<boolean | UrlTree> {
    return this.isAccessAllowed(childRoute, state);
  }

  async isAccessAllowed(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    const activeRole: Array<string> = roles;

    // Force the user to log in if currently unauthenticated.
    if (!this.authenticated) {
      await this.keycloak.login();
    }

    // Get the roles from keykloak.
    const keycloackRoles = this.keycloak.getUserRoles();

    // Get the roles required from the route.
    const requiredRoles = route.data['roles'];

    // Filtering roles
    this.roles = keycloackRoles.filter(v => activeRole.includes(v));

    // Check user info data in local storage
    const userLocal = this.userSoeService.getUserInfoFromLocalStorage();
    const roleFromLocalStorage = this.userSoeService.getRoleFromLocalStorage();

    if (!userLocal || this.roles[0] !== roleFromLocalStorage) {
      const userProfile = await this.keycloak.loadUserProfile(true);
      const result = await this.userSoeService.getUserInfo(
        userProfile.username
      );
      if (this.roles.length === 0) this.roles = ['user'];
      
      if (userLocal?.personalNumber !== userProfile.username) {
        this.router.navigate(['/']);
        this.localStorageService.saveData(LocalServiceConst.ROLE, this.roles[0]);
        this.localStorageService.saveData(LocalServiceConst.USER_INFO, JSON.stringify(result));
      }
    }

    // Allow the user to proceed if no additional roles are required to access the route.
    if (!(requiredRoles instanceof Array) || requiredRoles?.length === 0) {
      return true;
    }

    return requiredRoles.some((role: string) => this.roles.includes(role));
  }
}