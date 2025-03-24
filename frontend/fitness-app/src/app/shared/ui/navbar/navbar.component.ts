import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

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
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  login() {
    // this.keycloakService.login();
    console.log('Login clicked');
  }

  logout() {
    // this.keycloakService.logout();
    console.log('Logout clicked');
  }
}
