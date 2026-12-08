import { Provider } from '@angular/core';
import { EXERCISES_PROVIDERS } from './exercises/exercises.providers';
import { PROFILE_PROVIDERS } from './profile/profile.providers';
import { TRAININGS_PROVIDERS } from './trainings/trainings.providers';

export const FEATURES_PROVIDERS: Provider[] = [
  ...EXERCISES_PROVIDERS,
  ...PROFILE_PROVIDERS,
  ...TRAININGS_PROVIDERS,
];
