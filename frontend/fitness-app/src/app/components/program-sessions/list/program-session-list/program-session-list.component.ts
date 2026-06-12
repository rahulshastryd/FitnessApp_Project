import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ProgramSession } from 'src/app/models/program-session.model';
import { ProgramSessionService } from 'src/app/services/program-session.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-program-session-list',
  templateUrl: './program-session-list.component.html',
  imports: [CommonModule, RouterModule],
})
export class ProgramSessionListComponent implements OnInit {
  programSessions: ProgramSession[] = [];
  isLoading = true;

  constructor(private sessionService: ProgramSessionService,private toastService:ToastService) {}

  ngOnInit(): void {
    this.sessionService.getAllSessions().subscribe({
      next: (sessions) => {
        this.programSessions = sessions;
        this.isLoading = false;
        console.log("sessions=",sessions)
        debugger
        this.toastService.showToast('success','Program Sessions fetched successfully!!!',3000);

      },
      error: (error) => {
        console.error('Error fetching program sessions:', error);
        this.isLoading = false;
      },
    });
  }

  calculateDuration(startTime: string, endTime: string): number {
    const start = new Date(startTime);
    const end = new Date(endTime);
    return Math.abs(Math.floor((end.getTime() - start.getTime()) / (1000 * 60))); // Convert milliseconds to minutes
  }
}
