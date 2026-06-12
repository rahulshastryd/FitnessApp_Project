import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProgramSession } from 'src/app/models/program-session.model';

@Injectable({
  providedIn: 'root',
})
export class ProgramSessionService {
    private apiUrl = 'https://localhost:7075/api/program-sessions';
//   private apiUrl = `http://localhost:4200/assets/mock-program-sessions.json`; // Mock data file

  constructor(private http: HttpClient) {}

  // Fetch all program sessions
  getAllSessions(): Observable<ProgramSession[]> {
    return this.http.get<ProgramSession[]>(this.apiUrl);
  }

  // Fetch a single session by ID
  getSessionById(id: string): Observable<ProgramSession> {
    return this.http.get<ProgramSession>(`${this.apiUrl}/${id}/bookings`);
  }

  // Create a new program session
  createSession(session: ProgramSession): Observable<ProgramSession> {
    return this.http.post<ProgramSession>(this.apiUrl, session);
  }

  // Update a session
  updateSession(id: string | null , session: ProgramSession | null): Observable<ProgramSession> {
    return this.http.put<ProgramSession>(`${this.apiUrl}/${id}/booking`, session);
  }

  // Delete a session
  deleteSession(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
