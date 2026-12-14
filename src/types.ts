export type MuscleGroup = 'chest' | 'back' | 'shoulders' | 'legs' | 'glutes' | 'core' | 'arms';

export const MUSCLE_GROUPS: MuscleGroup[] = [
  'chest',
  'back',
  'shoulders',
  'legs',
  'glutes',
  'core',
  'arms',
];

export const MUSCLE_GROUP_LABEL: Record<MuscleGroup, string> = {
  chest: 'Chest',
  back: 'Back',
  shoulders: 'Shoulders',
  legs: 'Legs',
  glutes: 'Glutes',
  core: 'Core',
  arms: 'Arms',
};

export interface Exercise {
  id: string;
  name: string;
  muscleGroups: MuscleGroup[];
  equipment: string;
  defaultSets: number;
  defaultReps: string;
  // Excluded from the auto-generated routine (e.g. a cooldown block) — still pickable via "Add exercise".
  manualOnly?: boolean;
  // Osteopath-prescribed mobility/activation work. Not picked by the normal per-group routine
  // logic (always paired with manualOnly) — instead 1-2 of these get prepended to every
  // generated/replayed session, rotating by novelty, regardless of which muscle groups it covers.
  rehabStart?: boolean;
  // 'duration' exercises (a plank hold, a steady-state cardio block) log a single minutes:seconds
  // time per set instead of weight/reps. Defaults to weight/reps when absent.
  logType?: 'duration';
}

export interface Stretch {
  id: string;
  name: string;
  seconds: number;
  notes: string;
}

export interface ExerciseStat {
  exerciseId: string;
  timesDone: number;
  lastDoneAt: string | null;
  bestWeightKg: number | null;
}

export interface RoutinePick {
  exercise: Exercise;
  isNew: boolean;
  group: MuscleGroup;
}

export interface SetEntry {
  setIndex: number;
  weightKg: number | null;
  reps: number | null;
  durationSec: number | null;
}

export interface SessionRow {
  id: number;
  date: string;
  finished_at: string | null;
}

export interface ExerciseHistoryPoint {
  date: string;
  maxWeightKg: number | null;
  totalReps: number;
}

export type EffortLevel = 'easy' | 'mid' | 'hard';

export const EFFORT_LABEL: Record<EffortLevel, string> = {
  easy: 'Easy',
  mid: 'Mid',
  hard: 'Hard',
};

export interface PreviousExerciseLog {
  date: string;
  sets: { weightKg: number | null; reps: number | null; durationSec: number | null }[];
  effort: EffortLevel | null;
}

export type ScheduleActivity = 'gym' | 'padel' | 'pilates' | 'rest';

export const SCHEDULE_ACTIVITY_LABEL: Record<ScheduleActivity, string> = {
  gym: 'Gym',
  padel: 'Padel',
  pilates: 'Pilates',
  rest: 'Rest',
};

export const SCHEDULE_ACTIVITY_ORDER: ScheduleActivity[] = ['gym', 'padel', 'pilates', 'rest'];

// JS Date#getDay() convention: 0 = Sunday ... 6 = Saturday.
export type WeeklySchedule = Record<number, ScheduleActivity>;

export interface PlannedSessionExercise {
  id: number;
  exerciseId: string;
  orderIndex: number;
}

export interface PlannedSession {
  id: number;
  date: string;
  exercises: PlannedSessionExercise[];
}

/** A user-named, reusable routine saved from a session (e.g. "Full core") — picked deliberately
 * from the Workout tab's setup screen, as opposed to the automatic past-session replay logic. */
export interface RoutineTemplateSummary {
  id: number;
  name: string;
  createdAt: string;
  exerciseCount: number;
}

export interface RoutineTemplate {
  id: number;
  name: string;
  createdAt: string;
  exerciseIds: string[];
}

export type VoiceCommandIntent = 'log_sets' | 'adjust_routine' | 'unclear';
export type VoiceCommandFeedback = 'up' | 'down';

export interface VoiceCommandLogRow {
  id: number;
  createdAt: string;
  sessionDate: string;
  transcript: string;
  intent: VoiceCommandIntent;
  resultSummary: string;
  feedback: VoiceCommandFeedback | null;
  feedbackNote: string | null;
}
