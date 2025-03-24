import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TrainerListComponent } from './list/trainer-list/trainer-list.component';
import { RouterModule } from '@angular/router';
import { trainersRoutes } from './trainers.routes';



@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    TrainerListComponent,
    RouterModule.forChild(trainersRoutes)
  ]
})
export class TrainersModule { }
