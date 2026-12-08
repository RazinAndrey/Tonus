export interface Exercise {
  id: string;
  name: string;
}

export interface ExerciseListParams {
  query: string;
  limit?: number;
}

export type CreateExercise = Omit<Exercise, 'id'>;
