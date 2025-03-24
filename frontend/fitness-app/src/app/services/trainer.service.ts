import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trainer } from '../models/trainer.model';

@Injectable({
  providedIn: 'root',
})
export class TrainerService {
  private apiUrl = 'https://localhost:7075/api/trainers';
  // private apiUrl = 'http://localhost:4200/assets/mock-trainers.json'; // Path to mock data

  constructor(private http: HttpClient) {}

  getTrainers(): Observable<Trainer[]> {
    debugger
    return this.http.get<Trainer[]>(this.apiUrl);
  }

  getTrainerById(id: string): Observable<Trainer> {
    return this.http.get<Trainer>(`${this.apiUrl}/${id}`);
  }

  createTrainer(trainerData: Trainer): Observable<Trainer> {
    return this.http.post<Trainer>(this.apiUrl, trainerData);
  }

  updateTrainer(id: string, trainerData: Trainer): Observable<Trainer> {
    return this.http.put<Trainer>(`${this.apiUrl}/${id}`, trainerData);
  }

  deleteTrainer(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
