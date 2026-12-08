import { Routes } from '@angular/router';

export const TRAININGS_ROUTES: Routes = [
  {
    path: '',
    data: { titleKey: 'nav.trainings', subtitleKey: 'page.trainingsSubtitle' },
    loadComponent: () => import('./pages/trainings/trainings.page').then((m) => m.TrainingsPage),
  },
  {
    path: 'training-form',
    data: { titleKey: 'page.createTraining' },
    loadComponent: () =>
      import('./pages/training-form/training-form.component').then((m) => m.TrainingFormComponent),
  },
  {
    path: 'training-form/:trainingId',
    data: { titleKey: 'page.editTraining' },
    loadComponent: () =>
      import('./pages/training-form/training-form.component').then((m) => m.TrainingFormComponent),
  },
];
