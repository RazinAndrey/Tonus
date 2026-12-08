import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateTraining, Training } from '../models/training.model';
import { TrainingsApi } from './trainings-api';

@Injectable()
export class TrainingsApiService extends TrainingsApi {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/trainings';

  list(): Observable<Training[]> {
    return this.http.get<Training[]>(this.url);
  }

  get(id: string): Observable<Training> {
    return this.http.get<Training>(`${this.url}/${id}`);
  }

  create(training: CreateTraining): Observable<Training> {
    return this.http.post<Training>(this.url, training);
  }

  update(id: string, training: Partial<CreateTraining>): Observable<Training> {
    return this.http.patch<Training>(`${this.url}/${id}`, training);
  }

  remove(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
