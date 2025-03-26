import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { KeycloakProfile } from 'keycloak-js';
import { SharedModule } from './shared/shared.module';


@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterOutlet,SharedModule],
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'fitness-app';
  public isLoggedIn = false;
  public userProfile: KeycloakProfile | null = null;


  constructor() {
  }
  public async ngOnInit() {

    console.log("userprofile=",this.userProfile)
  }
}
