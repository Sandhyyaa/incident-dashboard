import { Injectable } from '@angular/core';
import { delay, Observable, of, throwError } from 'rxjs';

import { MOCK_INCIDENTS } from '../constants/mock-incidents';
import { Incident } from '../models/incident.model';

@Injectable({
  providedIn: 'root'
})
export class IncidentApiService {
  private readonly simulateError = false;

  getIncidents(): Observable<Incident[]> {
    if (this.simulateError) {
      return throwError(() => new Error('Failed to load incidents')).pipe(delay(700));
    }

    return of(MOCK_INCIDENTS).pipe(delay(700));
  }
}
