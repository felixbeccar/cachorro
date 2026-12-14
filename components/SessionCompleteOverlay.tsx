import { useEffect } from 'react';
import { Dimensions, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import ConfettiCannon from 'react-native-confetti-cannon';

import { colors, radius, spacing } from '../src/theme';

interface Props {
  visible: boolean;
  exerciseCount: number;
  minutes: number | null;
  onDismiss: () => void;
}

const { width } = Dimensions.get('window');

/** A hard-to-miss confirmation that a session actually finished — the "Saved" pill alone was easy to miss. */
export function SessionCompleteOverlay({ visible, exerciseCount, minutes, onDismiss }: Props) {
  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(onDismiss, 3000);
    return () => clearTimeout(timer);
  }, [visible, onDismiss]);

  if (!visible) return null;

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onDismiss}>
      <Pressable style={styles.backdrop} onPress={onDismiss}>
        <ConfettiCannon
          count={100}
          origin={{ x: width / 2, y: -20 }}
          fadeOut
          fallSpeed={2800}
          explosionSpeed={350}
        />
        <View style={styles.card}>
          <Text style={styles.emoji}>🎉</Text>
          <Text style={styles.title}>Session complete!</Text>
          <Text style={styles.subtitle}>
            {exerciseCount} exercise{exerciseCount === 1 ? '' : 's'}
            {minutes != null ? ` · ${minutes} min` : ''}
          </Text>
          <Text style={styles.hint}>Saved — tap anywhere to dismiss</Text>
        </View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(11,15,13,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.primary,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.xl * 1.5,
    alignItems: 'center',
  },
  emoji: {
    fontSize: 40,
    marginBottom: spacing.xs,
  },
  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: spacing.xs,
  },
  hint: {
    color: colors.textMuted,
    fontSize: 11,
    marginTop: spacing.md,
  },
});
