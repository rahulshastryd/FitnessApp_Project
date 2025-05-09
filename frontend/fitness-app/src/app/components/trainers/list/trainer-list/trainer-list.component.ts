import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { HasRolesDirective } from 'keycloak-angular';
import { TrainerService } from 'src/app/services/trainer.service';

@Component({
  imports: [CommonModule,HasRolesDirective],
  templateUrl: './trainer-list.component.html',
  styleUrl: './trainer-list.component.scss'
})
export class TrainerListComponent implements OnInit {
  trainers: any[] = [];
  isLoading = true;

  constructor(private trainerService: TrainerService) {}

  ngOnInit() {
    this.trainerService.getTrainers().subscribe({
      next: (data) => {
        this.trainers = data;
        this.isLoading = false;
        console.log("Trainers=",data)
      },
      error: (err) => {
        console.log(err)
        console.error('Error fetching trainers:', err);
        this.isLoading = false;
      },
    });
  }
}

