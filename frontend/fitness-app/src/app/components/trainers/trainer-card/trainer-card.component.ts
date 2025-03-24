import { Component, Input } from '@angular/core';
import { Trainer } from 'src/app/models/trainer.model';

@Component({
  selector: 'app-trainer-card',
  imports: [],
  templateUrl: './trainer-card.component.html',
  styleUrl: './trainer-card.component.scss'
})
export class TrainerCardComponent {
  @Input() trainer!: Trainer;
  dropdownOpen = false;

  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  onAddFriend() {
    console.log(`Added ${this.trainer.name} as a friend`);
  }

  onMessage() {
    console.log(`Sending message to ${this.trainer.name}`);
  }
}
