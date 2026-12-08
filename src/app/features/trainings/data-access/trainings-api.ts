import { Observable } from 'rxjs';
import { CreateTraining, Training } from '../models/training.model';

export abstract class TrainingsApi {
  abstract list(): Observable<Training[]>;
  abstract get(id: string): Observable<Training>;
  abstract create(training: CreateTraining): Observable<Training>;
  abstract update(id: string, training: Partial<CreateTraining>): Observable<Training>;
  abstract remove(id: string): Observable<void>;
}
