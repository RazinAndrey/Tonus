import { Injectable } from '@angular/core';
import { defer, delay, Observable, of, throwError } from 'rxjs';
import { CreateExercise, Exercise, ExerciseListParams } from '../models/exercise.model';
import { ExercisesApi } from './exercises-api';

@Injectable()
export class MockExercisesApi extends ExercisesApi {
  private readonly exercises: Exercise[] = [
    { id: '1', name: 'Приседания' },
    { id: '2', name: 'Отжимания' },
    { id: '3', name: 'Планка' },
  ];

  list(params: ExerciseListParams): Observable<Exercise[]> {
    return defer(() => {
      const query = params.query.trim().toLocaleLowerCase();

      const results = this.exercises
        .filter((exercises) => exercises.name.toLocaleLowerCase().includes(query))
        .slice(0, params.limit ?? 10)
        .map((exercise) => ({ ...exercise }));

      return of(results).pipe(delay(800));
    });
  }

  get(id: string): Observable<Exercise> {
    return defer(() => {
      const exercise = this.exercises.find((item) => item.id === id);
      return exercise ? of({ ...exercise }) : this.notFound(id);
    });
  }

  create(exercise: CreateExercise): Observable<Exercise> {
    return defer(() => {
      const created: Exercise = { ...exercise, id: crypto.randomUUID() };
      this.exercises.push(created);
      return of({ ...created });
    });
  }

  update(id: string, exercise: Partial<CreateExercise>): Observable<Exercise> {
    return defer(() => {
      const index = this.exercises.findIndex((item) => item.id === id);
      if (index === -1) return this.notFound(id);

      const updated = { ...this.exercises[index], ...exercise };
      this.exercises[index] = updated;
      return of({ ...updated });
    });
  }

  remove(id: string): Observable<void> {
    return defer(() => {
      const index = this.exercises.findIndex((item) => item.id === id);
      if (index === -1) return this.notFound(id);

      this.exercises.splice(index, 1);
      return of(undefined);
    });
  }

  private notFound(id: string): Observable<never> {
    return throwError(() => new Error(`Exercise ${id} not found`));
  }
}
