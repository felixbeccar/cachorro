import { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { estimateExerciseMinutes } from '../src/logic/timeline';
import { colors, radius, spacing } from '../src/theme';
import { EXERCISE_IMAGES } from '../src/data/exerciseImages';
import { EFFORT_LABEL, EffortLevel, Exercise, PreviousExerciseLog, SetEntry } from '../src/types';
import { MuscleBadge } from './MuscleBadge';
import { RestTimer } from './RestTimer';

const EFFORT_LEVELS: EffortLevel[] = ['easy', 'mid', 'hard'];

function formatShortDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function formatDuration(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return m > 0 ? `${m}:${String(s).padStart(2, '0')}` : `${s}s`;
}

function summarizePreviousSets(
  sets: { weightKg: number | null; reps: number | null; durationSec: number | null }[],
  isDuration: boolean
): string {
  if (isDuration) {
    const logged = sets.filter((s) => s.durationSec != null);
    if (logged.length === 0) return 'no sets logged';
    return logged.map((s) => formatDuration(s.durationSec as number)).join(', ');
  }
  const logged = sets.filter((s) => s.weightKg != null || s.reps != null);
  if (logged.length === 0) return 'no sets logged';
  const first = logged[0];
  const allSame = logged.every((s) => s.weightKg === first.weightKg && s.reps === first.reps);
  if (allSame) {
    return `${logged.length}×${first.weightKg ?? '-'}kg×${first.reps ?? '-'}`;
  }
  return logged.map((s) => `${s.weightKg ?? '-'}kg×${s.reps ?? '-'}`).join(', ');
}

interface NumericFieldProps {
  value: number | null;
  onChangeValue: (text: string) => void;
  keyboardType: 'decimal-pad' | 'number-pad';
  style: object;
}

/**
 * A plain controlled TextInput that echoes `String(value)` fights decimal entry: typing "82."
 * parses to the number 82, which redisplays as "82" and strips the "." before you can type the
 * digit after it. This keeps what you've actually typed as local state while focused, and only
 * reconciles with the canonical numeric value (e.g. an external change, or on blur) when idle.
 */
function NumericField({ value, onChangeValue, keyboardType, style }: NumericFieldProps) {
  const [text, setText] = useState(value != null ? String(value) : '');
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) setText(value != null ? String(value) : '');
  }, [value, focused]);

  return (
    <TextInput
      style={style}
      keyboardType={keyboardType}
      placeholder="-"
      placeholderTextColor={colors.textMuted}
      value={text}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onChangeText={(v) => {
        setText(v);
        onChangeValue(v);
      }}
    />
  );
}

interface DurationFieldProps {
  valueSec: number | null;
  onChangeTotalSeconds: (value: string) => void;
}

/** Splits a total-seconds value into minutes/seconds text inputs, merging back to total seconds
 * on every change — mirrors NumericField's "keep what you typed while focused" approach. */
function DurationField({ valueSec, onChangeTotalSeconds }: DurationFieldProps) {
  const toParts = (v: number | null) => ({
    min: v != null ? String(Math.floor(v / 60)) : '',
    sec: v != null ? String(v % 60) : '',
  });
  const [parts, setParts] = useState(toParts(valueSec));
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) setParts(toParts(valueSec));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [valueSec, focused]);

  function emit(min: string, sec: string) {
    if (min.trim() === '' && sec.trim() === '') {
      onChangeTotalSeconds('');
      return;
    }
    const m = Number(min.trim() === '' ? '0' : min);
    const s = Number(sec.trim() === '' ? '0' : sec);
    if (!Number.isFinite(m) || !Number.isFinite(s)) return;
    onChangeTotalSeconds(String(m * 60 + s));
  }

  return (
    <View style={styles.durationGroup}>
      <TextInput
        style={styles.durationInput}
        keyboardType="number-pad"
        placeholder="0"
        placeholderTextColor={colors.textMuted}
        value={parts.min}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChangeText={(v) => {
          setParts((p) => ({ ...p, min: v }));
          emit(v, parts.sec);
        }}
      />
      <Text style={styles.durationUnit}>min</Text>
      <TextInput
        style={styles.durationInput}
        keyboardType="number-pad"
        placeholder="0"
        placeholderTextColor={colors.textMuted}
        value={parts.sec}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChangeText={(v) => {
          setParts((p) => ({ ...p, sec: v }));
          emit(parts.min, v);
        }}
      />
      <Text style={styles.durationUnit}>sec</Text>
    </View>
  );
}

interface Props {
  exercise: Exercise;
  isNew: boolean;
  sets: SetEntry[];
  done: boolean;
  previousLog: PreviousExerciseLog | null;
  effort: EffortLevel | null;
  onChangeSet: (setIndex: number, field: 'weightKg' | 'reps' | 'durationSec', value: string) => void;
  onAddSet: () => void;
  onToggleDone: () => void;
  onChangeExercise: () => void;
  onRemove: () => void;
  onSetEffort: (effort: EffortLevel) => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
}

export function ExerciseCard({
  exercise,
  isNew,
  sets,
  done,
  previousLog,
  effort,
  onChangeSet,
  onAddSet,
  onToggleDone,
  onChangeExercise,
  onRemove,
  onSetEffort,
  canMoveUp,
  canMoveDown,
  onMoveUp,
  onMoveDown,
}: Props) {
  const [expanded, setExpanded] = useState(true);
  const [frame, setFrame] = useState<0 | 1>(0);
  const demoImages = EXERCISE_IMAGES[exercise.id];
  const isDuration = exercise.logType === 'duration';

  return (
    <View style={[styles.card, done && styles.cardDone]}>
      <Pressable style={styles.header} onPress={() => setExpanded((e) => !e)}>
        <View style={styles.orderColumn}>
          <Pressable
            hitSlop={8}
            disabled={!canMoveUp}
            onPress={onMoveUp}
            style={[styles.orderButton, !canMoveUp && styles.orderButtonDisabled]}
          >
            <Ionicons name="chevron-up" size={20} color={canMoveUp ? colors.text : colors.border} />
          </Pressable>
          <Pressable
            hitSlop={8}
            disabled={!canMoveDown}
            onPress={onMoveDown}
            style={[styles.orderButton, !canMoveDown && styles.orderButtonDisabled]}
          >
            <Ionicons name="chevron-down" size={20} color={canMoveDown ? colors.text : colors.border} />
          </Pressable>
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.titleRow}>
            <Text style={styles.name}>{exercise.name}</Text>
            <Text style={styles.durationPill}>{estimateExerciseMinutes(exercise)}'</Text>
            {isNew && (
              <View style={styles.newPill}>
                <Text style={styles.newPillText}>NEW</Text>
              </View>
            )}
          </View>
          <View style={styles.badgeRow}>
            {exercise.muscleGroups.map((g) => (
              <MuscleBadge key={g} group={g} />
            ))}
          </View>
          <Text style={styles.meta}>
            {exercise.equipment} · Target {exercise.defaultSets} x {exercise.defaultReps}
          </Text>
          {previousLog && (
            <Text style={styles.previousText}>
              Previous: {formatShortDate(previousLog.date)} · {summarizePreviousSets(previousLog.sets, isDuration)}
              {previousLog.effort ? ` · Effort: ${EFFORT_LABEL[previousLog.effort]}` : ''}
            </Text>
          )}
        </View>
        <Pressable hitSlop={10} onPress={onRemove} style={styles.removeButton}>
          <Ionicons name="trash-outline" size={18} color={colors.textMuted} />
        </Pressable>
        <Pressable hitSlop={10} onPress={onToggleDone} style={styles.checkbox}>
          <Ionicons
            name={done ? 'checkmark-circle' : 'ellipse-outline'}
            size={28}
            color={done ? colors.success : colors.textMuted}
          />
        </Pressable>
      </Pressable>

      {expanded && (
        <View style={styles.body}>
          {demoImages && (
            <Pressable onPress={() => setFrame((f) => (f === 0 ? 1 : 0))} style={styles.demoWrap}>
              <Image source={demoImages[frame]} style={styles.demoImage} resizeMode="cover" />
              <View style={styles.demoHint}>
                <Ionicons name="sync-outline" size={12} color={colors.text} />
                <Text style={styles.demoHintText}>tap to see {frame === 0 ? 'finish' : 'start'}</Text>
              </View>
            </Pressable>
          )}
          <View style={styles.setHeaderRow}>
            <Text style={[styles.setHeaderCell, { flex: 0.6 }]}>Set</Text>
            {isDuration ? (
              <Text style={styles.setHeaderCell}>Duration</Text>
            ) : (
              <>
                <Text style={styles.setHeaderCell}>Weight (kg)</Text>
                <Text style={styles.setHeaderCell}>Reps</Text>
              </>
            )}
          </View>
          {sets.map((set, i) => (
            <View style={styles.setRow} key={i}>
              <Text style={[styles.setIndex, { flex: 0.6 }]}>{i + 1}</Text>
              {isDuration ? (
                <DurationField
                  valueSec={set.durationSec}
                  onChangeTotalSeconds={(v) => onChangeSet(i, 'durationSec', v)}
                />
              ) : (
                <>
                  <NumericField
                    style={styles.input}
                    keyboardType="decimal-pad"
                    value={set.weightKg}
                    onChangeValue={(v) => onChangeSet(i, 'weightKg', v)}
                  />
                  <NumericField
                    style={styles.input}
                    keyboardType="number-pad"
                    value={set.reps}
                    onChangeValue={(v) => onChangeSet(i, 'reps', v)}
                  />
                </>
              )}
            </View>
          ))}

          <View style={styles.effortRow}>
            <Text style={styles.effortLabel}>Effort</Text>
            {EFFORT_LEVELS.map((level) => {
              const active = effort === level;
              return (
                <Pressable
                  key={level}
                  onPress={() => onSetEffort(level)}
                  style={[styles.effortPill, active && styles.effortPillActive]}
                >
                  <Text style={[styles.effortPillText, active && styles.effortPillTextActive]}>
                    {EFFORT_LABEL[level]}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.footerRow}>
            <Pressable style={styles.footerButton} onPress={onAddSet}>
              <Ionicons name="add" size={16} color={colors.primary} />
              <Text style={styles.footerButtonText}>Add set</Text>
            </Pressable>
            <Pressable style={styles.footerButton} onPress={onChangeExercise}>
              <Ionicons name="swap-horizontal" size={16} color={colors.textMuted} />
              <Text style={[styles.footerButtonText, { color: colors.textMuted }]}>Change exercise</Text>
            </Pressable>
          </View>

          <RestTimer />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  cardDone: {
    borderColor: colors.success,
  },
  header: {
    flexDirection: 'row',
    padding: spacing.lg,
    alignItems: 'flex-start',
  },
  orderColumn: {
    alignItems: 'center',
    marginRight: spacing.md,
    gap: spacing.sm,
  },
  orderButton: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    backgroundColor: colors.cardAlt,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderButtonDisabled: {
    opacity: 0.4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  name: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  newPill: {
    backgroundColor: colors.successMuted,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  newPillText: {
    color: colors.success,
    fontSize: 10,
    fontWeight: '700',
  },
  durationPill: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  badgeRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginTop: spacing.xs,
    flexWrap: 'wrap',
  },
  meta: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: spacing.xs,
  },
  previousText: {
    color: colors.primary,
    fontSize: 12,
    marginTop: spacing.xs,
  },
  removeButton: {
    marginLeft: spacing.md,
    marginTop: spacing.xs,
  },
  checkbox: {
    marginLeft: spacing.md,
    marginTop: spacing.xs,
  },
  body: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  demoWrap: {
    borderRadius: radius.md,
    overflow: 'hidden',
    marginBottom: spacing.md,
    backgroundColor: colors.cardAlt,
  },
  demoImage: {
    width: '100%',
    aspectRatio: 850 / 567,
  },
  demoHint: {
    position: 'absolute',
    right: spacing.sm,
    bottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.sm,
  },
  demoHintText: {
    color: colors.text,
    fontSize: 11,
    fontWeight: '600',
  },
  setHeaderRow: {
    flexDirection: 'row',
    marginBottom: spacing.xs,
  },
  setHeaderCell: {
    flex: 1,
    color: colors.textMuted,
    fontSize: 11,
    textTransform: 'uppercase',
  },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  setIndex: {
    color: colors.text,
    fontSize: 14,
  },
  input: {
    flex: 1,
    backgroundColor: colors.cardAlt,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    paddingVertical: 8,
    paddingHorizontal: spacing.sm,
    fontSize: 14,
  },
  durationGroup: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  durationInput: {
    flex: 1,
    backgroundColor: colors.cardAlt,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    paddingVertical: 8,
    paddingHorizontal: spacing.sm,
    fontSize: 14,
    textAlign: 'center',
  },
  durationUnit: {
    color: colors.textMuted,
    fontSize: 12,
  },
  effortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  effortLabel: {
    color: colors.textMuted,
    fontSize: 12,
    marginRight: spacing.xs,
  },
  effortPill: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
  },
  effortPillActive: {
    backgroundColor: colors.primaryMuted,
    borderColor: colors.primary,
  },
  effortPillText: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  effortPillTextActive: {
    color: colors.primary,
  },
  footerRow: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginTop: spacing.xs,
  },
  footerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  footerButtonText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
});
