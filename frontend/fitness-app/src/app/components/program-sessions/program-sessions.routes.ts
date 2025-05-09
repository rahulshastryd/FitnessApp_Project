import { Routes } from '@angular/router';
import { ProgramSessionListComponent } from './list/program-session-list/program-session-list.component';
import { canActivateAuthRole } from 'src/app/shared/guards/auth-role.guard';
import { ProgramSessionDetailComponent } from './program-session-detail/program-session-detail.component';

export const programSessionsRoutes: Routes = [
  // { path: '', component: ProgramSessionListComponent, canActivate: [canActivateAuthRole],
  //   data: { role: ['Admin','User','Trainer'] }},
    { path: '', component: ProgramSessionListComponent , canActivate:[canActivateAuthRole],data:{role:'Admin'}},
    {path: ':id/bookings',component:ProgramSessionDetailComponent , canActivate:[canActivateAuthRole],data:{role:'Admin'}}
];
