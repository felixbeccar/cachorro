import { StyleSheet, Text, View } from 'react-native';
import Body, { ExtendedBodyPart, Slug } from 'react-native-body-highlighter';

import { colors, spacing } from '../src/theme';
import { MuscleGroup } from '../src/types';

const MUSCLE_GROUP_SLUGS: Record<MuscleGroup, Slug[]> = {
  chest: ['chest'],
  back: ['upper-back', 'lower-back', 'trapezius'],
  shoulders: ['deltoids'],
  legs: ['quadriceps', 'hamstring', 'calves', 'adductors', 'tibialis'],
  glutes: ['gluteal'],
  core: ['abs', 'obliques'],
  arms: ['biceps', 'triceps', 'forearm'],
};

const ALL_GROUPS = Object.keys(MUSCLE_GROUP_SLUGS) as MuscleGroup[];

interface FigureProps {
  side: 'front' | 'back';
  colorOf: (group: MuscleGroup) => string;
  height?: number;
}

/** Shared anatomical body outline used by both the last/next comparison diagram and the single-session report. */
export function MuscleFigure({ side, colorOf, height = 200 }: FigureProps) {
  const data: ExtendedBodyPart[] = ALL_GROUPS.flatMap((group) =>
    MUSCLE_GROUP_SLUGS[group].map((slug) => ({ slug, color: colorOf(group) }))
  );

  return (
    <View style={styles.figureColumn}>
      <Body
        data={data}
        side={side}
        scale={height / 400}
        gender="male"
        border={colors.border}
        defaultFill={colors.cardAlt}
        defaultStroke="none"
      />
      <Text style={styles.figureLabel}>{side === 'front' ? 'Front' : 'Back'}</Text>
    </View>
  );
}

interface Props {
  lastGroups: MuscleGroup[];
  nextGroups: MuscleGroup[];
}

type HighlightState = 'both' | 'last' | 'next' | 'none';

function stateFor(group: MuscleGroup, last: Set<MuscleGroup>, next: Set<MuscleGroup>): HighlightState {
  const inLast = last.has(group);
  const inNext = next.has(group);
  if (inLast && inNext) return 'both';
  if (inLast) return 'last';
  if (inNext) return 'next';
  return 'none';
}

function colorFor(state: HighlightState): string {
  switch (state) {
    case 'both':
      return colors.warning;
    case 'last':
      return colors.success;
    case 'next':
      return colors.primary;
    default:
      return colors.border;
  }
}

export function BodyDiagram({ lastGroups, nextGroups }: Props) {
  const last = new Set(lastGroups);
  const next = new Set(nextGroups);
  const colorOf = (group: MuscleGroup) => colorFor(stateFor(group, last, next));

  return (
    <View>
      <View style={styles.figuresRow}>
        <MuscleFigure side="front" colorOf={colorOf} />
        <MuscleFigure side="back" colorOf={colorOf} />
      </View>

      <View style={styles.legend}>
        <LegendItem color={colors.success} label="Last session" />
        <LegendItem color={colors.primary} label="Next session" />
        <LegendItem color={colors.warning} label="Both" />
      </View>
    </View>
  );
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  figuresRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.xl,
  },
  figureColumn: {
    alignItems: 'center',
    width: 100,
  },
  figureLabel: {
    color: colors.textMuted,
    fontSize: 11,
    marginTop: spacing.xs,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    color: colors.textMuted,
    fontSize: 12,
  },
});
