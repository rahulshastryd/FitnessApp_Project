import { Component, OnInit } from '@angular/core';
import { TrainerService } from 'src/app/services/trainer.service';

@Component({
  imports: [],
  templateUrl: './trainer-list.component.html',
  styleUrl: './trainer-list.component.scss'
})
export class TrainerListComponent implements OnInit {
  trainers: any[] = [];
  isLoading = true;

  constructor(private trainerService: TrainerService) {}

  ngOnInit(): void {
    this.trainerService.getTrainers().subscribe(
      (data) => {
        this.trainers = data;
        this.isLoading = false;
      },
      (error) => {
        console.error('Error fetching trainers', error);
        this.isLoading = false;
      }
    );
  }
}

