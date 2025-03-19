import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { programSessionsRoutes } from './program-sessions.routes';
import { ProgramSessionListComponent } from './list/program-session-list/program-session-list.component';


@NgModule({
  declarations: [ProgramSessionListComponent],
  imports: [CommonModule, RouterModule.forChild(programSessionsRoutes)],
})
export class ProgramSessionsModule {}
