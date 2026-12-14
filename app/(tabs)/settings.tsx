import { useCallback, useState } from 'react';
import { Alert, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';

import { ImportDataModal } from '../../components/ImportDataModal';
import { SaveTemplateModal } from '../../components/SaveTemplateModal';
import { VoiceLogModal } from '../../components/VoiceLogModal';
import { WeeklyScheduleEditor } from '../../components/WeeklyScheduleEditor';
import { getExerciseById } from '../../src/data/exercises';
import {
  createRoutineTemplate,
  deleteRoutineTemplate,
  getAllVoiceCommandLogs,
  getRoutineTemplate,
  getWeeklySchedule,
  listRoutineTemplates,
  setDaySchedule,
  updateRoutineTemplate,
} from '../../src/db/queries';
import { exportAllData } from '../../src/logic/dataTransfer';
import { colors, radius, spacing } from '../../src/theme';
import { Exercise, RoutineTemplateSummary, ScheduleActivity, WeeklySchedule } from '../../src/types';

export default function SettingsScreen() {
  const [schedule, setSchedule] = useState<WeeklySchedule>({});
  const [templates, setTemplates] = useState<RoutineTemplateSummary[]>([]);
  const [importModalVisible, setImportModalVisible] = useState(false);
  const [voiceModalVisible, setVoiceModalVisible] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<{ id: number; name: string; exercises: Exercise[] } | null>(
    null
  );

  const load = useCallback(() => {
    setSchedule(getWeeklySchedule());
    setTemplates(listRoutineTemplates());
  }, []);

  useFocusEffect(load);

  function handleChangeDaySchedule(dayOfWeek: number, activity: ScheduleActivity) {
    setDaySchedule(dayOfWeek, activity);
    load();
  }

  function handleDeleteTemplate(templateId: number, name: string) {
    Alert.alert('Delete template', `Delete "${name}"? This can't be undone.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteRoutineTemplate(templateId);
          setTemplates((prev) => prev.filter((t) => t.id !== templateId));
        },
      },
    ]);
  }

  function handleEditTemplate(templateId: number) {
    const template = getRoutineTemplate(templateId);
    if (!template) return;
    const exercises = template.exerciseIds.map((id) => getExerciseById(id)).filter((e): e is Exercise => !!e);
    setEditingTemplate({ id: templateId, name: template.name, exercises });
  }

  function handleSaveEditedTemplate(name: string, exerciseIds: string[]) {
    if (!editingTemplate) return;
    updateRoutineTemplate(editingTemplate.id, name, exerciseIds);
    setTemplates(listRoutineTemplates());
    setEditingTemplate(null);
  }

  function handleDuplicateTemplate(templateId: number, name: string) {
    const template = getRoutineTemplate(templateId);
    if (!template) return;
    Alert.prompt(
      'Duplicate template',
      'Name for the copy',
      (newName) => {
        const trimmed = (newName ?? '').trim();
        if (trimmed === '') return;
        createRoutineTemplate(trimmed, template.exerciseIds);
        setTemplates(listRoutineTemplates());
      },
      'plain-text',
      `${name} copy`
    );
  }

  async function handleExportData() {
    const json = exportAllData();
    try {
      await Share.share({ message: json });
    } catch {
      // User cancelled the share sheet — nothing to do.
    }
  }

  function handleImported() {
    Alert.alert('Imported', "Your history from the old phone is here now.");
  }

  async function handleShareVoiceLog() {
    const logs = getAllVoiceCommandLogs();
    if (logs.length === 0) {
      Alert.alert('No voice commands yet', 'Use the voice command on the Workout tab a few times first.');
      return;
    }
    const lines = logs.map((log) => {
      const rating = log.feedback === 'up' ? '👍' : log.feedback === 'down' ? '👎' : '—';
      const note = log.feedbackNote ? ` (note: ${log.feedbackNote})` : '';
      return `[${log.sessionDate}] "${log.transcript}" → ${log.intent}: ${log.resultSummary} ${rating}${note}`;
    });
    const message = `cachorro voice command log (${logs.length} entries)\n\n${lines.join('\n')}`;
    try {
      await Share.share({ message });
    } catch {
      // User cancelled the share sheet — nothing to do.
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Settings</Text>

      <Text style={styles.sectionTitle}>Weekly schedule</Text>
      <Text style={styles.sectionCaption}>Tap a day to cycle Gym → Padel → Pilates → Rest</Text>
      <WeeklyScheduleEditor schedule={schedule} onChangeDay={handleChangeDaySchedule} />

      <Text style={styles.sectionTitle}>AI</Text>
      <Pressable style={styles.row} onPress={() => setVoiceModalVisible(true)}>
        <Ionicons name="key-outline" size={18} color={colors.primary} />
        <Text style={styles.rowText}>Manage API key</Text>
        <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
      </Pressable>

      <Text style={styles.sectionTitle}>Your templates</Text>
      {templates.length === 0 ? (
        <Text style={styles.emptyText}>
          No saved templates yet — finish a session on the Workout tab and tap "Save as template".
        </Text>
      ) : (
        templates.map((t) => (
          <View key={t.id} style={styles.templateRow}>
            <Ionicons name="bookmark" size={16} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.templateName}>{t.name}</Text>
              <Text style={styles.templateSubtitle}>
                {t.exerciseCount} exercise{t.exerciseCount === 1 ? '' : 's'}
              </Text>
            </View>
            <Pressable onPress={() => handleEditTemplate(t.id)} hitSlop={10}>
              <Ionicons name="pencil-outline" size={18} color={colors.textMuted} />
            </Pressable>
            <Pressable onPress={() => handleDuplicateTemplate(t.id, t.name)} hitSlop={10}>
              <Ionicons name="copy-outline" size={18} color={colors.textMuted} />
            </Pressable>
            <Pressable onPress={() => handleDeleteTemplate(t.id, t.name)} hitSlop={10}>
              <Ionicons name="trash-outline" size={18} color={colors.textMuted} />
            </Pressable>
          </View>
        ))
      )}

      <Text style={styles.sectionTitle}>Voice command log</Text>
      <Text style={styles.sectionCaption}>
        Every voice command you've used, with your 👍/👎 ratings — share it over to review and improve.
      </Text>
      <Pressable style={styles.shareButton} onPress={handleShareVoiceLog}>
        <Ionicons name="share-outline" size={16} color={colors.primary} />
        <Text style={styles.shareButtonText}>Share voice command log</Text>
      </Pressable>

      <Text style={styles.sectionTitle}>Move to a new phone</Text>
      <Text style={styles.sectionCaption}>
        Everything lives only on this device — export your workout history here, then paste it into Import on
        the new phone.
      </Text>
      <Pressable style={styles.shareButton} onPress={handleExportData}>
        <Ionicons name="share-outline" size={16} color={colors.primary} />
        <Text style={styles.shareButtonText}>Export all data</Text>
      </Pressable>
      <Pressable style={styles.shareButton} onPress={() => setImportModalVisible(true)}>
        <Ionicons name="download-outline" size={16} color={colors.primary} />
        <Text style={styles.shareButtonText}>Import data</Text>
      </Pressable>

      <ImportDataModal
        visible={importModalVisible}
        onClose={() => setImportModalVisible(false)}
        onImported={handleImported}
      />

      <VoiceLogModal
        visible={voiceModalVisible}
        manageKeyMode
        onClose={() => setVoiceModalVisible(false)}
        onApplyLog={() => {}}
        onAdjustRoutine={() => {}}
      />

      <SaveTemplateModal
        visible={editingTemplate != null}
        initialExercises={editingTemplate?.exercises ?? []}
        initialName={editingTemplate?.name ?? ''}
        title="Edit template"
        saveButtonLabel="Save changes"
        onClose={() => setEditingTemplate(null)}
        onSave={handleSaveEditedTemplate}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xl * 2,
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '800',
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  sectionCaption: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: -spacing.xs,
    marginBottom: spacing.sm,
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: 13,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  rowText: {
    flex: 1,
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  templateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  templateName: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  templateSubtitle: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 1,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    marginBottom: spacing.lg,
  },
  shareButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
});
