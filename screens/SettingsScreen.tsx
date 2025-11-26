import React, { useState } from 'react';
import { View, StyleSheet, Pressable, Switch, TextInput, Alert, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { ThemedText } from '@/components/ThemedText';
import { useTheme } from '@/hooks/useTheme';
import { useAppState } from '@/context/AppStateContext';
import { Spacing, BorderRadius, AccentColors, AccentTheme } from '@/constants/theme';

const THEME_COLORS: { key: AccentTheme; color: string }[] = [
  { key: 'blue', color: '#3b82f6' },
  { key: 'gold', color: '#eab308' },
  { key: 'crimson', color: '#ef4444' },
  { key: 'emerald', color: '#10b981' },
  { key: 'purple', color: '#a855f7' },
];

export default function SettingsScreen() {
  const { theme, isDark, toggleColorScheme, accentTheme, setAccentTheme } = useTheme();
  const { state, setUserName, addTask, resetAllData, toggleTaskPermanent } = useAppState();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();

  const [screenTimeInput, setScreenTimeInput] = useState('');
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(state.userName);
  const [newTaskInput, setNewTaskInput] = useState('');

  const handleSyncScreenTime = () => {
    const hours = parseFloat(screenTimeInput);
    if (hours && hours > 0 && hours <= 24) {
      Alert.alert('Synced!', `Screen time of ${hours} hours recorded.`);
      setScreenTimeInput('');
    } else {
      Alert.alert('Invalid Input', 'Please enter a valid number of hours (1-24).');
    }
  };

  const handleSaveName = () => {
    if (nameInput.trim()) {
      setUserName(nameInput.trim());
      setEditingName(false);
    }
  };

  const handleAddPermanentTask = () => {
    if (newTaskInput.trim()) {
      addTask(newTaskInput.trim(), 'general');
      setNewTaskInput('');
      Alert.alert('Task Added', 'New permanent task has been added.');
    }
  };

  const handleResetData = () => {
    Alert.alert(
      'Reset All Data?',
      'This will reset all your progress, tasks, and settings. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reset', 
          style: 'destructive', 
          onPress: async () => {
            await resetAllData();
            Alert.alert('Success', 'All data has been reset.');
          } 
        },
      ]
    );
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      contentContainerStyle={{ paddingTop: insets.top + Spacing.xl, paddingBottom: tabBarHeight + Spacing.xl }}
    >
      <Animated.View entering={FadeInDown.duration(300)} style={styles.content}>
        <View style={styles.header}>
          <ThemedText style={styles.title}>Settings</ThemedText>
        </View>

        <View style={[styles.section, { backgroundColor: theme.backgroundDefault, borderColor: '#eab30850' }]}>
          <ThemedText style={[styles.sectionTitle, { color: '#eab308' }]}>EXTERNAL DATA</ThemedText>
          <ThemedText style={[styles.sectionDesc, { color: theme.textMuted }]}>Sync Mobile Screen Time (Hrs)</ThemedText>
          <View style={styles.inputRow}>
            <TextInput
              style={[styles.input, { backgroundColor: theme.backgroundRoot, borderColor: theme.border, color: theme.text }]}
              placeholder="Hrs"
              placeholderTextColor={theme.textMuted}
              keyboardType="numeric"
              value={screenTimeInput}
              onChangeText={setScreenTimeInput}
            />
            <Pressable
              onPress={handleSyncScreenTime}
              style={({ pressed }) => [
                styles.syncButton,
                { backgroundColor: pressed ? 'rgba(234, 179, 8, 0.3)' : 'rgba(234, 179, 8, 0.2)', borderColor: '#eab30880' },
              ]}
            >
              <ThemedText style={[styles.syncButtonText, { color: '#eab308' }]}>SYNC SETTINGS</ThemedText>
            </Pressable>
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <ThemedText style={[styles.sectionTitle, { color: theme.accent }]}>PROFILE</ThemedText>
          <View style={styles.profileRow}>
            {editingName ? (
              <View style={styles.editNameRow}>
                <TextInput
                  style={[styles.nameInput, { backgroundColor: theme.backgroundRoot, borderColor: theme.border, color: theme.text }]}
                  value={nameInput}
                  onChangeText={setNameInput}
                  autoFocus
                />
                <Pressable onPress={handleSaveName} style={[styles.saveButton, { backgroundColor: theme.accent }]}>
                  <Feather name="check" size={18} color="#fff" />
                </Pressable>
              </View>
            ) : (
              <View style={styles.nameDisplay}>
                <ThemedText style={styles.nameText}>{state.userName}</ThemedText>
                <Pressable onPress={() => setEditingName(true)} style={styles.editButton}>
                  <Feather name="edit-2" size={16} color={theme.textMuted} />
                </Pressable>
              </View>
            )}
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <ThemedText style={[styles.sectionTitle, { color: theme.accent }]}>APPEARANCE</ThemedText>
          
          <View style={styles.themeRow}>
            <ThemedText style={styles.themeLabel}>Light Mode</ThemedText>
            <Switch
              value={!isDark}
              onValueChange={toggleColorScheme}
              trackColor={{ false: theme.border, true: theme.accent }}
              thumbColor="#fff"
            />
          </View>

          <ThemedText style={[styles.colorLabel, { color: theme.textMuted }]}>Accent Color</ThemedText>
          <View style={styles.colorGrid}>
            {THEME_COLORS.map((item) => (
              <Pressable
                key={item.key}
                onPress={() => setAccentTheme(item.key)}
                style={[
                  styles.colorButton,
                  { backgroundColor: item.color },
                  accentTheme === item.key && styles.colorButtonActive,
                ]}
              >
                {accentTheme === item.key && <Feather name="check" size={16} color="#fff" />}
              </Pressable>
            ))}
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <ThemedText style={[styles.sectionTitle, { color: theme.accent }]}>PERMANENT ROUTINE</ThemedText>
          
          <TextInput
            style={[styles.taskInput, { backgroundColor: theme.backgroundRoot, borderColor: theme.border, color: theme.text }]}
            placeholder="Add a permanent daily task..."
            placeholderTextColor={theme.textMuted}
            value={newTaskInput}
            onChangeText={setNewTaskInput}
          />
          
          <Pressable
            onPress={handleAddPermanentTask}
            style={({ pressed }) => [
              styles.addTaskButton,
              { borderColor: theme.border, backgroundColor: pressed ? theme.backgroundSecondary : 'transparent' },
            ]}
          >
            <ThemedText style={{ color: theme.text }}>+ Add Permanent Task</ThemedText>
          </Pressable>
        </View>

        <View style={[styles.section, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <ThemedText style={[styles.sectionTitle, { color: theme.accent }]}>NOTIFICATIONS</ThemedText>
          
          <View style={styles.settingRow}>
            <View>
              <ThemedText style={styles.settingLabel}>Timer Notifications</ThemedText>
              <ThemedText style={[styles.settingDesc, { color: theme.textMuted }]}>Get notified when timer ends</ThemedText>
            </View>
            <Switch
              value={true}
              trackColor={{ false: theme.border, true: theme.accent }}
              thumbColor="#fff"
            />
          </View>

          <View style={styles.settingRow}>
            <View>
              <ThemedText style={styles.settingLabel}>Daily Reminders</ThemedText>
              <ThemedText style={[styles.settingDesc, { color: theme.textMuted }]}>Remind to complete tasks</ThemedText>
            </View>
            <Switch
              value={true}
              trackColor={{ false: theme.border, true: theme.accent }}
              thumbColor="#fff"
            />
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: theme.backgroundDefault, borderColor: '#ef444450' }]}>
          <ThemedText style={[styles.sectionTitle, { color: '#ef4444' }]}>DANGER ZONE</ThemedText>
          
          <Pressable
            onPress={handleResetData}
            style={({ pressed }) => [
              styles.dangerButton,
              { borderColor: '#ef4444', backgroundColor: pressed ? 'rgba(239, 68, 68, 0.2)' : 'transparent' },
            ]}
          >
            <Feather name="trash-2" size={16} color="#ef4444" />
            <ThemedText style={[styles.dangerButtonText, { color: '#ef4444' }]}>Reset All Data</ThemedText>
          </Pressable>
        </View>

        <View style={styles.footer}>
          <ThemedText style={[styles.footerText, { color: theme.textMuted }]}>Momentum v1.0.0</ThemedText>
          <ThemedText style={[styles.footerText, { color: theme.textMuted }]}>Built with focus</ThemedText>
        </View>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.lg,
  },
  header: {
    marginBottom: Spacing.sm,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  section: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    gap: Spacing.md,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  sectionDesc: {
    fontSize: 11,
  },
  inputRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  input: {
    width: 60,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    fontSize: 14,
  },
  syncButton: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    alignItems: 'center',
  },
  syncButtonText: {
    fontSize: 12,
    fontWeight: '700',
  },
  profileRow: {
    marginTop: Spacing.sm,
  },
  nameDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nameText: {
    fontSize: 18,
    fontWeight: '600',
  },
  editButton: {
    padding: Spacing.sm,
  },
  editNameRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  nameInput: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    fontSize: 16,
  },
  saveButton: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.xs,
    justifyContent: 'center',
    alignItems: 'center',
  },
  themeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  themeLabel: {
    fontSize: 14,
  },
  colorLabel: {
    fontSize: 12,
    marginTop: Spacing.sm,
  },
  colorGrid: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  colorButton: {
    flex: 1,
    height: 36,
    borderRadius: BorderRadius.xs,
    justifyContent: 'center',
    alignItems: 'center',
  },
  colorButtonActive: {
    borderWidth: 2,
    borderColor: '#fff',
  },
  taskInput: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    fontSize: 14,
  },
  addTaskButton: {
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    borderStyle: 'dashed',
    alignItems: 'center',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  settingDesc: {
    fontSize: 11,
    marginTop: 2,
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
  },
  dangerButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    gap: Spacing.xs,
  },
  footerText: {
    fontSize: 12,
  },
});
