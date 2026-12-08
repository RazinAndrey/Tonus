import { Provider } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpExercisesApi } from './data-access/exercises-api.http';
import { MockExercisesApi } from './data-access/exercises-api.mock';
import { ExercisesApi } from './data-access/exercises-api';

export const EXERCISES_PROVIDERS: Provider[] = [
  {
    provide: ExercisesApi,
    useClass: environment.useMockApi ? MockExercisesApi : HttpExercisesApi,
  },
];
