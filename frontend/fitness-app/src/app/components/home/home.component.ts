import { Component, effect, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { KEYCLOAK_EVENT_SIGNAL, KeycloakEvent, KeycloakEventType, ReadyArgs, typeEventArgs } from 'keycloak-angular';

@Component({
  selector: 'app-home',
  imports: [RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
    authenticated = false;

    constructor(){
      const keycloakSignal = inject(KEYCLOAK_EVENT_SIGNAL);

      effect(()=>{
        const keycloakEvent = keycloakSignal();

        if (keycloakEvent.type === KeycloakEventType.Ready) {
          this.authenticated = typeEventArgs<ReadyArgs>(keycloakEvent.args);
        }
  
        if (keycloakEvent.type === KeycloakEventType.AuthLogout) {
          this.authenticated = false;
        }
        console.log("keycloakEvent.type=",keycloakEvent)
        
      })
      console.log("userAuthenticated=",this.authenticated);
    }
}
