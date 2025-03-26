import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { programSessionsRoutes } from './program-sessions.routes';
import { ProgramSessionListComponent } from './list/program-session-list/program-session-list.component';
import { ProgramSessionDetailComponent } from './program-session-detail/program-session-detail.component';


@NgModule({
  declarations: [],
  imports: [CommonModule, RouterModule.forChild(programSessionsRoutes),ProgramSessionListComponent,ProgramSessionDetailComponent],
})
export class ProgramSessionsModule {}
