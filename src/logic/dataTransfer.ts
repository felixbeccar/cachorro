import {
  createSession,
  finishSession,
  getSessionDetail,
  getWeeklySchedule,
  listSessions,
  replaceSessionExercises,
  setDaySchedule,
} from '../db/queries';
import { EffortLevel, ScheduleActivity } from '../types';

const EXPORT_VERSION = 1;

interface ExportedSet {
  weightKg: number | null;
  reps: number | null;
  durationSec: number | null;
}

interface ExportedExercise {
  exerciseId: string;
  effort: EffortLevel | null;
  sets: ExportedSet[];
}

interface ExportedSession {
  date: string;
  finishedAt: string;
  exercises: ExportedExercise[];
}

export interface DataExport {
  version: number;
  exportedAt: string;
  weeklySchedule: Record<number, ScheduleActivity>;
  sessions: ExportedSession[];
}

/**
 * Bundles finished workout history + the weekly schedule into one JSON blob — meant to be shared
 * off the phone (email/AirDrop/Notes) and pasted into Import on a new phone, since there's no
 * cloud sync and everything otherwise lives only in this device's local SQLite.
 */
export function exportAllData(): string {
  const sessions = listSessions();
  const exportedSessions: ExportedSession[] = sessions.map((s) => {
    const detail = getSessionDetail(s.id);
    return {
      date: s.date,
      finishedAt: s.finished_at as string,
      exercises: detail.map((d) => ({
        exerciseId: d.exerciseId,
        effort: d.effort,
        sets: d.sets.map((set) => ({ weightKg: set.weightKg, reps: set.reps, durationSec: set.durationSec })),
      })),
    };
  });

  const payload: DataExport = {
    version: EXPORT_VERSION,
    exportedAt: new Date().toISOString(),
    weeklySchedule: getWeeklySchedule(),
    sessions: exportedSessions,
  };
  return JSON.stringify(payload);
}

export function parseDataExport(json: string): DataExport {
  const parsed = JSON.parse(json);
  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.sessions)) {
    throw new Error("That doesn't look like a cachorro data export.");
  }
  return parsed as DataExport;
}

/**
 * Recreates each session fresh (new ids assigned locally) rather than trying to preserve the
 * original session ids — simpler and safe to run on an otherwise-empty new phone. Calling this
 * twice will duplicate sessions, so the caller should confirm with the user first.
 */
export function importAllData(data: DataExport): { sessionsImported: number } {
  for (const [dayOfWeek, activity] of Object.entries(data.weeklySchedule ?? {})) {
    setDaySchedule(Number(dayOfWeek), activity);
  }

  for (const session of data.sessions) {
    const id = createSession(session.date, null);
    replaceSessionExercises(
      id,
      session.exercises.map((ex) => ({
        exerciseId: ex.exerciseId,
        effort: ex.effort,
        sets: ex.sets,
      }))
    );
    finishSession(id, session.finishedAt);
  }

  return { sessionsImported: data.sessions.length };
}
