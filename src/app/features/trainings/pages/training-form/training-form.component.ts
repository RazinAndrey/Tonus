import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { PageLayoutComponent } from '../../../../shared/layouts/page-layout/page-layout.component';
import { Training } from '../../models/training.model';
import { InputComponent } from '../../../../shared/ui/input/input.component';
import { ExercisesApi } from '../../../exercises/data-access/exercises-api';
import { TrainingsApi } from '../../data-access/trainings-api';

@Component({
  selector: 'app-training-form',
  templateUrl: './training-form.component.html',
  styleUrls: ['./training-form.component.scss'],
  imports: [PageLayoutComponent, InputComponent, FormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrainingFormComponent {
  private readonly exercisesApi = inject(ExercisesApi);
  private readonly trainingsApi = inject(TrainingsApi);

  readonly trainingId = input<string | undefined>();
  readonly isEditMode = computed(() => Boolean(this.trainingId()));

  readonly trainingModel = signal<Training>({
    id: '',
    title: '',
    short_description: '',
    exercises: [],
    description: '',
  });
  readonly trainingForm = form(this.trainingModel);

  readonly searchModel = signal('');
  readonly searchForm = form(this.searchModel);
  readonly searchOpen = signal(false);

  // TODO: Подключить поиск упражнений с обязательными параметрами list({ query, limit }).
  // readonly catalog = toSignal(this.exercisesApi.list(), { ... });
}
