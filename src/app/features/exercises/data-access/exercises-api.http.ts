import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateExercise, Exercise, ExerciseListParams } from '../models/exercise.model';
import { ExercisesApi } from './exercises-api';

@Injectable()
export class HttpExercisesApi extends ExercisesApi {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/exercises';

  list(params: ExerciseListParams): Observable<Exercise[]> {
    return this.http.get<Exercise[]>(this.url, {
      params: { q: params.query, limit: params.limit ?? 10 },
    });
  }

  get(id: string): Observable<Exercise> {
    return this.http.get<Exercise>(`${this.url}/${id}`);
  }

  create(exercise: CreateExercise): Observable<Exercise> {
    return this.http.post<Exercise>(this.url, exercise);
  }

  update(id: string, exercise: Partial<CreateExercise>): Observable<Exercise> {
    return this.http.patch<Exercise>(`${this.url}/${id}`, exercise);
  }

  remove(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
