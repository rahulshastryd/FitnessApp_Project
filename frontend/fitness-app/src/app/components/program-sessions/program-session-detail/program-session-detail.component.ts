import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProgramSession } from 'src/app/models/program-session.model';
import { Trainer } from 'src/app/models/trainer.model';
import { ProgramSessionService } from 'src/app/services/program-session.service';
import { videoMap } from 'src/assets/videos/videoMap';

@Component({
  selector: 'app-program-session-detail',
  imports: [CommonModule, RouterModule],
  templateUrl: './program-session-detail.component.html',
  styleUrl: './program-session-detail.component.scss'
})
export class ProgramSessionDetailComponent implements OnInit {
  constructor(private route: ActivatedRoute, private sessionService: ProgramSessionService,private sanitizer: DomSanitizer) { }

  programSession: ProgramSession | null = null;
  isLoading = true;
  errorMessage: string | null = null;
  safeVideoUrl: SafeResourceUrl | null = null;

  ngOnInit(): void {
    const sessionId = this.route.snapshot.paramMap.get('id');

    if (sessionId) {
      this.sessionService.getSessionById(sessionId).subscribe({
        next: (session) => {
          this.programSession = session;
          this.safeVideoUrl = this.sanitizeVideoUrl(session.name);
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error fetching session:', err);
          this.errorMessage = 'Failed to load session details.';
          this.isLoading = false;
        }
      });
    } else {
      this.errorMessage = 'Invalid session ID.';
      this.isLoading = false;
    }
  }

  sanitizeVideoUrl(sessionName: string): SafeResourceUrl {
    // const videoMap: { [key: string]: string } = {
    //   'HIIT Workout': 'J212vz33gU4',
    //   'Strength Training': 'vcBig73ojpE',
    //   'Morning Yoga': 'VaoV1PrYft4',
    //   'Functional Training': 'XLLM90syq88',
    //   'Cardio Blast': '5llr1tE8Y7k',
    //   'CrossFit': '5IYOeFYbS2Y',
    //   'Pilates': 'C2HX2pNbUCM',
    //   'Zumba Dance': '3TmHluYlJs4'
    // };

    const videoId = videoMap[sessionName] || 'dQw4w9WgXcQ'; // Default video if no match
    const fullUrl = `https://www.youtube.com/embed/${videoId}`;

    return this.sanitizer.bypassSecurityTrustResourceUrl(fullUrl);
  }
}
