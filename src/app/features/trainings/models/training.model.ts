import { Exercise } from '../../exercises/models/exercise.model';

export interface Training {
  id: string;
  title: string;
  exercises: Exercise[];
  short_description: string;
  description: string;
}

export type CreateTraining = Omit<Training, 'id'>;
