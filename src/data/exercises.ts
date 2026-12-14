import { Exercise } from '../types';

export const EXERCISES: Exercise[] = [
  // Chest
  { id: 'bench-press', name: 'Barbell Bench Press', muscleGroups: ['chest', 'arms'], equipment: 'Barbell', defaultSets: 3, defaultReps: '6-10' },
  { id: 'incline-db-press', name: 'Incline Dumbbell Press', muscleGroups: ['chest', 'shoulders'], equipment: 'Dumbbell', defaultSets: 3, defaultReps: '8-12' },
  { id: 'push-up', name: 'Push-Up', muscleGroups: ['chest', 'arms', 'core'], equipment: 'Bodyweight', defaultSets: 3, defaultReps: '10-20' },
  { id: 'chest-fly', name: 'Cable Chest Fly', muscleGroups: ['chest'], equipment: 'Cable', defaultSets: 3, defaultReps: '12-15' },
  { id: 'dips', name: 'Chest Dips', muscleGroups: ['chest', 'arms'], equipment: 'Dip bars', defaultSets: 3, defaultReps: '8-12' },

  // Back
  { id: 'pull-up', name: 'Pull-Up', muscleGroups: ['back', 'arms'], equipment: 'Pull-up bar', defaultSets: 3, defaultReps: '5-10' },
  { id: 'lat-pulldown', name: 'Lat Pulldown', muscleGroups: ['back', 'arms'], equipment: 'Cable machine', defaultSets: 3, defaultReps: '8-12' },
  { id: 'barbell-row', name: 'Barbell Row', muscleGroups: ['back', 'arms'], equipment: 'Barbell', defaultSets: 3, defaultReps: '6-10' },
  { id: 'seated-cable-row', name: 'Seated Cable Row', muscleGroups: ['back'], equipment: 'Cable', defaultSets: 3, defaultReps: '10-12' },
  { id: 'db-single-arm-row', name: 'Single-Arm Dumbbell Row', muscleGroups: ['back', 'arms'], equipment: 'Dumbbell', defaultSets: 3, defaultReps: '8-12 / side' },

  // Shoulders
  { id: 'overhead-press', name: 'Standing Overhead Press', muscleGroups: ['shoulders', 'arms'], equipment: 'Barbell', defaultSets: 3, defaultReps: '6-10' },
  { id: 'db-shoulder-press', name: 'Dumbbell Shoulder Press', muscleGroups: ['shoulders', 'arms'], equipment: 'Dumbbell', defaultSets: 3, defaultReps: '8-12' },
  { id: 'lateral-raise', name: 'Dumbbell Lateral Raise', muscleGroups: ['shoulders'], equipment: 'Dumbbell', defaultSets: 3, defaultReps: '12-15' },
  { id: 'face-pull', name: 'Cable Face Pull', muscleGroups: ['shoulders', 'back'], equipment: 'Cable', defaultSets: 3, defaultReps: '12-15' },
  { id: 'rear-delt-fly', name: 'Rear Delt Fly', muscleGroups: ['shoulders', 'back'], equipment: 'Dumbbell', defaultSets: 3, defaultReps: '12-15' },

  // Legs
  { id: 'back-squat', name: 'Barbell Back Squat', muscleGroups: ['legs', 'glutes', 'core'], equipment: 'Barbell', defaultSets: 3, defaultReps: '6-10' },
  { id: 'leg-press', name: 'Leg Press', muscleGroups: ['legs', 'glutes'], equipment: 'Machine', defaultSets: 3, defaultReps: '10-12' },
  { id: 'romanian-deadlift', name: 'Romanian Deadlift', muscleGroups: ['legs', 'glutes', 'back'], equipment: 'Barbell', defaultSets: 3, defaultReps: '8-10' },
  { id: 'walking-lunge', name: 'Walking Lunge', muscleGroups: ['legs', 'glutes'], equipment: 'Dumbbell', defaultSets: 3, defaultReps: '10-12 / leg' },
  { id: 'leg-curl', name: 'Seated Leg Curl', muscleGroups: ['legs'], equipment: 'Machine', defaultSets: 3, defaultReps: '10-12' },
  { id: 'standing-leg-curl-cable', name: 'Standing Cable Leg Curl', muscleGroups: ['legs'], equipment: 'Cable', defaultSets: 3, defaultReps: '10-12 / leg' },
  { id: 'leg-extension', name: 'Leg Extension', muscleGroups: ['legs'], equipment: 'Machine', defaultSets: 3, defaultReps: '12-15' },
  { id: 'calf-raise', name: 'Standing Calf Raise', muscleGroups: ['legs'], equipment: 'Machine / Dumbbell', defaultSets: 3, defaultReps: '12-20' },
  { id: 'seated-calf-raise', name: 'Seated Calf Raise', muscleGroups: ['legs'], equipment: 'Machine', defaultSets: 3, defaultReps: '12-20' },

  // Glutes
  { id: 'hip-thrust', name: 'Barbell Hip Thrust', muscleGroups: ['glutes', 'legs'], equipment: 'Barbell', defaultSets: 3, defaultReps: '8-12' },
  { id: 'cable-kickback', name: 'Cable Glute Kickback', muscleGroups: ['glutes'], equipment: 'Cable', defaultSets: 3, defaultReps: '12-15 / leg' },
  { id: 'bulgarian-split-squat', name: 'Bulgarian Split Squat', muscleGroups: ['glutes', 'legs'], equipment: 'Dumbbell', defaultSets: 3, defaultReps: '8-12 / leg' },
  { id: 'glute-bridge', name: 'Glute Bridge', muscleGroups: ['glutes', 'core'], equipment: 'Bodyweight', defaultSets: 3, defaultReps: '15-20' },
  { id: 'single-leg-glute-bridge', name: 'Single-Leg Glute Bridge', muscleGroups: ['glutes', 'core'], equipment: 'Bodyweight', defaultSets: 3, defaultReps: '10-15 / leg' },

  // Core
  { id: 'plank', name: 'Plank', muscleGroups: ['core'], equipment: 'Bodyweight', defaultSets: 3, defaultReps: '30-60 sec', logType: 'duration' },
  { id: 'side-plank', name: 'Side Plank', muscleGroups: ['core'], equipment: 'Bodyweight', defaultSets: 2, defaultReps: '30-45 sec / side', logType: 'duration' },
  { id: 'high-plank-arm-reach', name: 'High Plank with Arm Reach', muscleGroups: ['core', 'shoulders'], equipment: 'Bodyweight', defaultSets: 3, defaultReps: '8-12 / side' },
  { id: 'hanging-leg-raise', name: 'Hanging Leg Raise', muscleGroups: ['core'], equipment: 'Pull-up bar', defaultSets: 3, defaultReps: '8-15' },
  { id: 'cable-crunch', name: 'Cable Crunch', muscleGroups: ['core'], equipment: 'Cable', defaultSets: 3, defaultReps: '12-15' },
  { id: 'russian-twist', name: 'Russian Twist', muscleGroups: ['core'], equipment: 'Dumbbell / Plate', defaultSets: 3, defaultReps: '15-20' },
  { id: 'seated-windshield-wipers', name: 'Seated Windshield Wipers', muscleGroups: ['core'], equipment: 'Bodyweight', defaultSets: 3, defaultReps: '10-15 / side' },
  { id: 'ab-wheel-rollout', name: 'Ab Wheel Rollout', muscleGroups: ['core'], equipment: 'Ab wheel', defaultSets: 3, defaultReps: '8-12' },
  { id: 'captains-chair-knee-raise', name: "Captain's Chair Knee Raise", muscleGroups: ['core'], equipment: "Captain's chair / power tower", defaultSets: 3, defaultReps: '12-15' },

  // Arms
  { id: 'barbell-curl', name: 'Barbell Bicep Curl', muscleGroups: ['arms'], equipment: 'Barbell', defaultSets: 3, defaultReps: '8-12' },
  { id: 'hammer-curl', name: 'Dumbbell Hammer Curl', muscleGroups: ['arms'], equipment: 'Dumbbell', defaultSets: 3, defaultReps: '10-12' },
  { id: 'tricep-pushdown', name: 'Cable Tricep Pushdown', muscleGroups: ['arms'], equipment: 'Cable', defaultSets: 3, defaultReps: '10-15' },
  { id: 'overhead-tricep-extension', name: 'Overhead Tricep Extension', muscleGroups: ['arms'], equipment: 'Dumbbell', defaultSets: 3, defaultReps: '10-12' },
  { id: 'close-grip-bench', name: 'Close-Grip Bench Press', muscleGroups: ['arms', 'chest'], equipment: 'Barbell', defaultSets: 3, defaultReps: '8-10' },

  // Cardio
  { id: 'indoor-bike', name: 'Indoor Bike', muscleGroups: ['legs'], equipment: 'Stationary bike', defaultSets: 1, defaultReps: '10 min', manualOnly: true, logType: 'duration' },

  // Cooldown
  { id: 'stretching', name: 'Stretching', muscleGroups: ['legs', 'back'], equipment: 'Bodyweight', defaultSets: 1, defaultReps: '10-15 min', manualOnly: true },

  // Osteopath mobility/rehab bank — 1-2 of these always open a generated session (see
  // pickRehabStart in routineGenerator.ts), independent of muscle groups selected that day.
  // From "Blueprint de Rehabilitación y Movilidad Funcional" (osteopath, 5 Oct 2026).
  { id: 'osteo-crook-breathing', name: 'Crook Lying Breathing', muscleGroups: ['core'], equipment: 'Bodyweight', defaultSets: 3, defaultReps: '10', manualOnly: true, rehabStart: true },
  { id: 'osteo-cat-cow-assisted', name: 'Assisted Cat-Cow', muscleGroups: ['back', 'core'], equipment: 'Bodyweight', defaultSets: 3, defaultReps: '8-10', manualOnly: true, rehabStart: true },
  { id: 'osteo-quad-stretch-kneeling', name: 'Kneeling Quad Stretch', muscleGroups: ['legs'], equipment: 'Bodyweight', defaultSets: 2, defaultReps: '8 / leg', manualOnly: true, rehabStart: true },
  { id: 'osteo-windshield-wipers-seated', name: 'Seated Hip Windshield Wipers', muscleGroups: ['glutes', 'core'], equipment: 'Bodyweight', defaultSets: 2, defaultReps: '10 total', manualOnly: true, rehabStart: true },
  { id: 'osteo-clamshell', name: 'Gentle Clamshell', muscleGroups: ['glutes'], equipment: 'Bodyweight', defaultSets: 3, defaultReps: '10-12 / side', manualOnly: true, rehabStart: true },
  { id: 'osteo-glute-bridge', name: 'Activation Glute Bridge', muscleGroups: ['glutes', 'core'], equipment: 'Bodyweight', defaultSets: 3, defaultReps: '10', manualOnly: true, rehabStart: true },
  { id: 'osteo-supine-hamstring-stretch', name: 'Supine Hamstring Towel Stretch', muscleGroups: ['legs'], equipment: 'Towel', defaultSets: 2, defaultReps: '8 / leg', manualOnly: true, rehabStart: true },
  { id: 'osteo-hip-90-90-transitions', name: 'Hip 90/90 Transitions', muscleGroups: ['glutes', 'legs'], equipment: 'Bodyweight', defaultSets: 2, defaultReps: '6', manualOnly: true, rehabStart: true },
  { id: 'osteo-dead-bug', name: 'Modified Dead Bug', muscleGroups: ['core'], equipment: 'Bodyweight', defaultSets: 3, defaultReps: '8 / leg', manualOnly: true, rehabStart: true },
  { id: 'osteo-bird-dog-band', name: 'Band Bird-Dog', muscleGroups: ['core', 'back'], equipment: 'Resistance band', defaultSets: 3, defaultReps: '8 / side', manualOnly: true, rehabStart: true },
  { id: 'osteo-frog-stretch', name: 'Frog Stretch', muscleGroups: ['legs', 'glutes'], equipment: 'Bodyweight', defaultSets: 2, defaultReps: '6-8', manualOnly: true, rehabStart: true },
  { id: 'osteo-low-lunge-rotation', name: 'Low Lunge with Rotation', muscleGroups: ['legs', 'back'], equipment: 'Bodyweight', defaultSets: 2, defaultReps: '6 / side', manualOnly: true, rehabStart: true },
  { id: 'osteo-box-squat', name: 'Controlled Box Squat', muscleGroups: ['legs', 'glutes'], equipment: 'Box / chair', defaultSets: 3, defaultReps: '10', manualOnly: true, rehabStart: true },
  { id: 'osteo-single-leg-glute-bridge', name: 'Single-Leg Activation Bridge', muscleGroups: ['glutes', 'core'], equipment: 'Bodyweight', defaultSets: 3, defaultReps: '8 / leg', manualOnly: true, rehabStart: true },
  { id: 'osteo-cossack-stretch', name: 'Progressive Cossack Stretch', muscleGroups: ['legs', 'glutes'], equipment: 'Bodyweight', defaultSets: 2, defaultReps: '6-8 / side', manualOnly: true, rehabStart: true },
  { id: 'osteo-advanced-clamshell-band', name: 'Advanced Banded Clamshell', muscleGroups: ['glutes'], equipment: 'Mini resistance band', defaultSets: 3, defaultReps: '10-12 / side', manualOnly: true, rehabStart: true },
  { id: 'osteo-childs-pose-side-reach', name: "Child's Pose with Side Reach", muscleGroups: ['back', 'core'], equipment: 'Bodyweight', defaultSets: 2, defaultReps: '30 sec / side', manualOnly: true, rehabStart: true },
  { id: 'osteo-figure-4-piriformis-stretch', name: 'Figure-4 Piriformis Stretch', muscleGroups: ['glutes', 'legs'], equipment: 'Bodyweight', defaultSets: 2, defaultReps: '30-45 sec / leg', manualOnly: true, rehabStart: true },
  { id: 'osteo-worlds-greatest-stretch', name: "World's Greatest Stretch", muscleGroups: ['legs', 'back', 'core'], equipment: 'Bodyweight', defaultSets: 2, defaultReps: '5 / side', manualOnly: true, rehabStart: true },
  { id: 'osteo-forearm-plank-modified', name: 'Modified Forearm Plank', muscleGroups: ['core'], equipment: 'Bodyweight', defaultSets: 3, defaultReps: '20-30 sec', manualOnly: true, rehabStart: true },
];

export function getExerciseById(id: string): Exercise | undefined {
  return EXERCISES.find((e) => e.id === id);
}
