import { Provider } from '@angular/core';
import { environment } from '../../../environments/environment';
import { MockTrainingsApiService } from './data-access/mock-trainings-api.service';
import { TrainingsApi } from './data-access/trainings-api';
import { TrainingsApiService } from './data-access/trainings-api.service';

export const TRAININGS_PROVIDERS: Provider[] = [
  {
    provide: TrainingsApi,
    useClass: environment.production ? TrainingsApiService : MockTrainingsApiService,
  },
];
