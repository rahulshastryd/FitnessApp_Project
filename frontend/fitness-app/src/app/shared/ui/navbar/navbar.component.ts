import { CommonModule } from '@angular/common';
import { Component, effect, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { HasRolesDirective, KEYCLOAK_EVENT_SIGNAL, KeycloakEventType, ReadyArgs, typeEventArgs } from 'keycloak-angular';
import { KeycloakAdapter, KeycloakProfile } from 'keycloak-js';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
  imports:[CommonModule,RouterModule,HasRolesDirective]
})
export class NavbarComponent {
  isMenuOpen = false;
  isAuthenticated = false;
  userName: string | null = null;
  public isLoggedIn = false;
  public userProfile: KeycloakProfile | null = null;

  constructor() {
    const keycloakSignal = inject(KEYCLOAK_EVENT_SIGNAL);
    // debugger
    effect(() => {
      const keycloakEvent = keycloakSignal();

      if (keycloakEvent.type === KeycloakEventType.Ready) {
        this.isAuthenticated = typeEventArgs<ReadyArgs>(keycloakEvent.args);
        console.log("userProfile=",this.userProfile)
        console.log("Authenticated?=",this.isAuthenticated)
      }

      if (keycloakEvent.type === KeycloakEventType.AuthLogout) {
        this.isAuthenticated = false;
      }
    });
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  login() {
    // this.keycloakService.login();
    console.log('Login clicked');
    this.isAuthenticated = true
  }

  logout() {
    // this.keycloakService.logout();
    console.log('Logout clicked');
    this.isAuthenticated = false
  }
}
