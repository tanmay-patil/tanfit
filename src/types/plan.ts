export type MuscleGroup =
  | 'chest'
  | 'back'
  | 'legs'
  | 'shoulders'
  | 'arms'
  | 'core'
  | 'front_delts'
  | 'side_delts'
  | 'rear_delts'
  | 'biceps'
  | 'triceps'
  | 'quads'
  | 'hamstrings'
  | 'calves'
  | 'glutes'
  | 'lats'
  | 'traps'
  | 'lower_back';

export interface ExerciseDefinition {
  exercise_id: string;
  name: string;
  primary_muscle: MuscleGroup;
  secondary_muscles: MuscleGroup[];
  equipment: string;
}

export interface RepRange {
  min: number;
  max: number;
}

export interface PlannedExercise {
  exercise_id: string;
  sets: number;
  rep_range: RepRange;
  rir_range: RepRange;
  rest_sec: number;
  notes?: string;
}

export interface CardioGuidance {
  recommended: boolean;
  type: string;
  duration_min: number;
  intensity: 'easy' | 'moderate' | 'hard';
}

export interface WorkoutTemplate {
  workout_id: string;
  name: string;
  exercises: PlannedExercise[];
  cardio_guidance?: CardioGuidance;
}

export interface PlanConfig {
  plan_version: string;
  active_phase: string;
  default_week: number;
  weekly_schedule: Record<
    'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday',
    string
  >;
  workouts: Record<string, WorkoutTemplate>;
}
