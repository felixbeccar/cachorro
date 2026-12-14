import { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { ExercisePickerModal } from './ExercisePickerModal';
import { colors, radius, spacing } from '../src/theme';
import { Exercise } from '../src/types';

interface Props {
  visible: boolean;
  initialExercises: Exercise[];
  initialName?: string;
  title?: string;
  saveButtonLabel?: string;
  onClose: () => void;
  onSave: (name: string, exerciseIds: string[]) => void;
}

export function SaveTemplateModal({
  visible,
  initialExercises,
  initialName = '',
  title = 'Save as template',
  saveButtonLabel = 'Save template',
  onClose,
  onSave,
}: Props) {
  const [name, setName] = useState(initialName);
  const [exercises, setExercises] = useState<Exercise[]>(initialExercises);
  const [pickerVisible, setPickerVisible] = useState(false);

  // Reset to the given routine/name each time the modal opens, not on every parent re-render.
  useEffect(() => {
    if (visible) {
      setName(initialName);
      setExercises(initialExercises);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  function handleRemove(id: string) {
    setExercises((prev) => prev.filter((e) => e.id !== id));
  }

  const canSave = name.trim() !== '' && exercises.length > 0;

  function handleSave() {
    if (!canSave) return;
    onSave(name.trim(), exercises.map((e) => e.id));
  }

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose} presentationStyle="pageSheet">
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>
          <Pressable onPress={onClose} hitSlop={10}>
            <Ionicons name="close" size={26} color={colors.text} />
          </Pressable>
        </View>

        <TextInput
          style={styles.nameInput}
          placeholder="Template name, e.g. Full core"
          placeholderTextColor={colors.textMuted}
          value={name}
          onChangeText={setName}
        />

        <ScrollView contentContainerStyle={styles.list} keyboardShouldPersistTaps="handled">
          {exercises.map((exercise) => (
            <View key={exercise.id} style={styles.row}>
              <Text style={styles.rowName}>{exercise.name}</Text>
              <Pressable onPress={() => handleRemove(exercise.id)} hitSlop={10}>
                <Ionicons name="close-circle" size={20} color={colors.textMuted} />
              </Pressable>
            </View>
          ))}
          {exercises.length === 0 && <Text style={styles.emptyText}>No exercises yet — add at least one.</Text>}

          <Pressable style={styles.addButton} onPress={() => setPickerVisible(true)}>
            <Ionicons name="add" size={18} color={colors.primary} />
            <Text style={styles.addButtonText}>Add exercise</Text>
          </Pressable>
        </ScrollView>

        <Pressable style={[styles.saveButton, !canSave && styles.saveButtonDisabled]} onPress={handleSave} disabled={!canSave}>
          <Text style={styles.saveButtonText}>{saveButtonLabel}</Text>
        </Pressable>
      </View>

      <ExercisePickerModal
        visible={pickerVisible}
        excludeIds={exercises.map((e) => e.id)}
        onSelect={(exercise) => setExercises((prev) => [...prev, exercise])}
        onClose={() => setPickerVisible(false)}
      />
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingTop: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  nameInput: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    color: colors.text,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.md,
  },
  list: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl * 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  rowName: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: 13,
    textAlign: 'center',
    marginVertical: spacing.lg,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    marginTop: spacing.xs,
  },
  addButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  saveButtonDisabled: {
    opacity: 0.4,
  },
  saveButtonText: {
    color: colors.bg,
    fontSize: 16,
    fontWeight: '700',
  },
});
