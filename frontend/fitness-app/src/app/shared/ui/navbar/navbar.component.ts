import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { KeycloakService } from 'keycloak-angular';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
  imports:[CommonModule,RouterModule]
})
export class NavbarComponent {
  isMenuOpen = false;
  isAuthenticated = false;
  userName: string | null = null;

  constructor(private router: Router) {
    // this.keycloakService.isLoggedIn().then((loggedIn) => {
    //   this.isAuthenticated = loggedIn;
    //   if (loggedIn) {
    //     this.keycloakService.loadUserProfile().then((profile) => {
    //       this.userName = profile.username;
    //     });
    //   }
    // });
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  login() {
    // this.keycloakService.login();
  }

  logout() {
    // this.keycloakService.logout();
  }
}
