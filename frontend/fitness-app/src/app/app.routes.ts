import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/auth/login/login.component';
import { PaymentsComponent } from './components/payments/payments.component';
import { ProfileComponent } from './components/auth/profile/profile.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { TrainersComponent } from './components/trainers/trainers.component';
import { ProgramSessionsComponent } from './components/program-sessions/program-sessions.component';
import { ProgramSessionDetailComponent } from './components/program-sessions/program-session-detail/program-session-detail.component';
import { ForbiddenComponent } from './components/auth/forbidden/forbidden.component';
import { canActivateAuthRole } from './shared/guards/auth-role.guard';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent) },
    { path: 'program-sessions', loadChildren: () => import('./components/program-sessions/program-sessions.routes').then(m => m.programSessionsRoutes) },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'profile', component: ProfileComponent },
    // { path: 'program-sessions', component: ProgramSessionsComponent,canActivate: [canActivateAuthRole],
    //   data: { role: 'Admin' } },
    { path: 'program-sessions', loadChildren: () => import('./components/program-sessions/program-sessions.module').then(m => m.ProgramSessionsModule) },
    // { path: 'program-session/:id/bookings', component: ProgramSessionDetailComponent },
    { path: 'trainers', loadChildren: () => import('./components/trainers/trainers.module').then(m => m.TrainersModule) },
    { path: 'payments', component: PaymentsComponent },
    { path: 'forbidden', component: ForbiddenComponent },
    { path: '**', redirectTo: '' } // Redirect unknown routes to Home
  ];