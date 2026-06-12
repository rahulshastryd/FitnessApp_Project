import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { KeycloakProfile } from 'keycloak-js';
import { SharedModule } from './shared/shared.module';
import { TauiToastComponent } from "@ngx-tailwind-ui/toast";

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterOutlet,SharedModule,TauiToastComponent],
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

    console.log("userprofile=",this.userProfile?.username)
  }
}
