import { Observable } from 'rxjs';
import { CreateExercise, Exercise, ExerciseListParams } from '../models/exercise.model';

export abstract class ExercisesApi {
  abstract list(params: ExerciseListParams): Observable<Exercise[]>;
  abstract get(id: string): Observable<Exercise>;
  abstract create(exercise: CreateExercise): Observable<Exercise>;
  abstract update(id: string, exercise: Partial<CreateExercise>): Observable<Exercise>;
  abstract remove(id: string): Observable<void>;
}
