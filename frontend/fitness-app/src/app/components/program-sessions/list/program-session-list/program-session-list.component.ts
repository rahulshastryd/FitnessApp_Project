import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ProgramSession } from 'src/app/models/program-session.model';
import { ProgramSessionService } from 'src/app/services/program-session.service';

@Component({
  selector: 'app-program-session-list',
  templateUrl: './program-session-list.component.html',
  imports: [CommonModule, RouterModule],
})
export class ProgramSessionListComponent implements OnInit {
  programSessions: ProgramSession[] = [];
  isLoading = true;

  constructor(private sessionService: ProgramSessionService) {}

  ngOnInit(): void {
    this.sessionService.getAllSessions().subscribe({
      next: (sessions) => {
        this.programSessions = sessions;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error fetching program sessions:', error);
        this.isLoading = false;
      },
    });
  }
}
