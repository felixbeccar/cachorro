import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { importAllData, parseDataExport } from '../src/logic/dataTransfer';
import { colors, radius, spacing } from '../src/theme';

interface Props {
  visible: boolean;
  onClose: () => void;
  onImported: () => void;
}

export function ImportDataModal({ visible, onClose, onImported }: Props) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  function resetAndClose() {
    setText('');
    setErrorMessage('');
    onClose();
  }

  function handleImport() {
    setErrorMessage('');
    setLoading(true);
    try {
      const data = parseDataExport(text.trim());
      const count = data.sessions.length;
      Alert.alert(
        `Import ${count} session${count === 1 ? '' : 's'}?`,
        'This adds to whatever is already on this phone — it never deletes anything, and running it twice will duplicate sessions.',
        [
          { text: 'Cancel', style: 'cancel', onPress: () => setLoading(false) },
          {
            text: 'Import',
            onPress: () => {
              importAllData(data);
              setLoading(false);
              resetAndClose();
              onImported();
            },
          },
        ]
      );
    } catch (err: any) {
      setLoading(false);
      setErrorMessage(err?.message ?? "Couldn't read that — make sure you pasted the whole export.");
    }
  }

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={resetAndClose} presentationStyle="pageSheet">
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.header}>
          <Text style={styles.title}>Import data</Text>
          <Pressable onPress={resetAndClose} hitSlop={10}>
            <Ionicons name="close" size={26} color={colors.text} />
          </Pressable>
        </View>
        <View style={styles.content}>
          <Text style={styles.hint}>
            Paste the text from "Export all data" on your old phone (from however you sent it to
            yourself — email, Notes, AirDrop).
          </Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={text}
            onChangeText={setText}
            placeholder="Paste exported data here..."
            placeholderTextColor={colors.textMuted}
            multiline
            autoCapitalize="none"
            autoCorrect={false}
          />
          {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
          <Pressable
            style={[styles.primaryButton, (loading || !text.trim()) && styles.primaryButtonDisabled]}
            onPress={handleImport}
            disabled={loading || !text.trim()}
          >
            {loading ? <ActivityIndicator color={colors.bg} /> : <Text style={styles.primaryButtonText}>Import</Text>}
          </Pressable>
        </View>
      </KeyboardAvoidingView>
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
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  hint: {
    color: colors.textMuted,
    fontSize: 12,
    marginBottom: spacing.md,
    lineHeight: 17,
  },
  input: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    fontSize: 13,
    marginBottom: spacing.md,
  },
  textArea: {
    flex: 1,
    textAlignVertical: 'top',
  },
  errorText: {
    color: colors.danger,
    fontSize: 13,
    marginBottom: spacing.md,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  primaryButtonDisabled: {
    opacity: 0.5,
  },
  primaryButtonText: {
    color: colors.bg,
    fontSize: 15,
    fontWeight: '700',
  },
});
