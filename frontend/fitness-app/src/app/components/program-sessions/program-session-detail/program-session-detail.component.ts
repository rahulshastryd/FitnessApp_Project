import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProgramSession } from 'src/app/models/program-session.model';
import { Trainer } from 'src/app/models/trainer.model';
import { ProgramSessionService } from 'src/app/services/program-session.service';
import { videoMap } from 'src/assets/videos/videoMap';
import { canActivateAuthRole } from 'src/app/shared/guards/auth-role.guard';
import {FormControl, FormGroup, NgForm, ReactiveFormsModule, Validators} from '@angular/forms';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-program-session-detail',
  imports: [CommonModule, RouterModule,ReactiveFormsModule],
  templateUrl: './program-session-detail.component.html',
  styleUrl: './program-session-detail.component.scss'
})
export class ProgramSessionDetailComponent implements OnInit {
  constructor(private route: ActivatedRoute, private sessionService: ProgramSessionService, private sanitizer: DomSanitizer,private toastService:ToastService) { }
  sessionId: string | null = null;

  programSession!: ProgramSession;
  isLoading = true;
  errorMessage: string | null = null;
  safeVideoUrl: SafeResourceUrl | null = null;
  isOpen = false;
  programSessionForm!: FormGroup;

  ngOnInit(): void {
    
    this.programSessionForm = new FormGroup({
      url: new FormControl(""),
      name: new FormControl(this.programSession?.name,[Validators.required]),
      description: new FormControl(this.programSession?.description,[Validators.required]),
      startTime: new FormControl(this.convertToDateTime(this.programSession?.startTime),[Validators.required]),
      endTime: new FormControl(this.convertToDateTime(this.programSession?.endTime),[Validators.required])

    })


    this.sessionId = this.route.snapshot.paramMap.get('id');

    if (this.sessionId) {
      this.sessionService.getSessionById(this.sessionId).subscribe({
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

  openModal() {
    this.isOpen = true;
    this.programSessionForm = new FormGroup({
      url: new FormControl(""),
      name: new FormControl(this.programSession?.name,[Validators.required]),
      description: new FormControl(this.programSession?.description,[Validators.required]),
      startTime: new FormControl(this.convertToDateTime(this.programSession?.startTime) ,[Validators.required]),
      endTime: new FormControl(this.convertToDateTime(this.programSession?.endTime),[Validators.required])

    })
    
  }

  closeModal() {
    this.isOpen = false;
  }

  // hasRequiredRoles(str:string){
  //   this.canActivateAuthRole.
  // }

  saveProgramSessionDetails(programSessionForm:any)
  {
    console.log("Program Session Details Event Saved",programSessionForm.value);
    debugger
    this.programSession.name = programSessionForm.value.name ;
    this.programSession.description = programSessionForm.value.description ;
    this.programSession.startTime = programSessionForm.value.startTime;
    this.programSession.endTime = programSessionForm.value.endTime ;
    this.sessionService.updateSession(this.sessionId,this.programSession).subscribe({
    next:()=>{
      console.log("Session Details Updated Successfully!!!");
      this.toastService.showToast('success','Program Sessions fetched successfully!!!',3000);
    },
    error:(err)=>{
      console.log("Session Details Update Failed!!!");
    }
    })
  }

  convertToDateTime(str:any)
  {
    if(str === null || str === undefined || str.trim() === '')
    {
      return null;
    }
    else{
      console.log(new Date(str))
      return new Date(str);
    }
  }


}
