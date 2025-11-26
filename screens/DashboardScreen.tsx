import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Pressable,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { useAppState } from '@/context/AppStateContext';
import { Spacing, BorderRadius, StatColors } from '@/constants/theme';
import { ScreenScrollView } from '@/components/ScreenScrollView';

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export default function DashboardScreen() {
  const { theme, isDark } = useTheme();
  const { state, toggleTask, addTask, deleteTask } = useAppState();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const xpProgress = (state.xp / state.xpRequired) * 100;
  const todayIndex = new Date().getDay();
  const adjustedIndex = todayIndex === 0 ? 6 : todayIndex - 1;

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      addTask(newTaskTitle.trim());
      setNewTaskTitle('');
      setShowAddTask(false);
    }
  };

  const handleDeleteTask = (id: string) => {
    Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteTask(id) },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.md, backgroundColor: isDark ? 'rgba(15, 17, 21, 0.95)' : 'rgba(243, 244, 246, 0.95)' }]}>
        <View style={styles.headerTop}>
          <View style={styles.headerLeft}>
            <View style={styles.nameRow}>
              <ThemedText style={styles.userName}>{state.userName}</ThemedText>
              <ThemedText style={[styles.level, { color: theme.accent }]}>LV. {state.level}</ThemedText>
            </View>
          </View>
          <ThemedText style={[styles.rank, { color: theme.accent }]}>{state.rank}</ThemedText>
        </View>

        <View style={styles.statsGrid}>
          <View style={[styles.statCard, { backgroundColor: theme.backgroundDefault, borderColor: StatColors.physical.border }]}>
            <Feather name="award" size={16} color={StatColors.physical.main} />
            <ThemedText style={styles.statLabel}>PHYSICAL</ThemedText>
            <ThemedText style={[styles.statValue, { color: StatColors.physical.main }]}>{state.stats.physical}</ThemedText>
          </View>
          <View style={[styles.statCard, { backgroundColor: theme.backgroundDefault, borderColor: StatColors.work.border }]}>
            <Feather name="tool" size={16} color={StatColors.work.main} />
            <ThemedText style={styles.statLabel}>WORK</ThemedText>
            <ThemedText style={[styles.statValue, { color: StatColors.work.main }]}>{state.stats.work}</ThemedText>
          </View>
          <View style={[styles.statCard, { backgroundColor: theme.backgroundDefault, borderColor: StatColors.focus.border }]}>
            <Feather name="target" size={16} color={StatColors.focus.main} />
            <ThemedText style={styles.statLabel}>FOCUS</ThemedText>
            <ThemedText style={[styles.statValue, { color: StatColors.focus.main }]}>{state.stats.focus}</ThemedText>
          </View>
        </View>

        <View style={styles.xpSection}>
          <View style={styles.xpLabels}>
            <ThemedText style={[styles.xpLabel, { color: theme.textMuted }]}>PRODUCTIVITY LEVEL</ThemedText>
            <ThemedText style={[styles.xpLabel, { color: theme.textMuted }]}>{state.xp} / {state.xpRequired}</ThemedText>
          </View>
          <View style={[styles.xpContainer, { backgroundColor: theme.border }]}>
            <Animated.View
              style={[
                styles.xpFill,
                {
                  width: `${xpProgress}%`,
                  backgroundColor: theme.accent,
                  shadowColor: theme.accent,
                },
              ]}
            />
          </View>
        </View>
      </View>

      <ScreenScrollView
        style={{ backgroundColor: theme.backgroundRoot }}
        contentContainerStyle={{ paddingTop: 0, paddingBottom: tabBarHeight + Spacing.xl }}
      >
        <Animated.View entering={FadeInDown.duration(300)} style={styles.content}>
          <View style={styles.weekGrid}>
            {DAYS.map((day, index) => (
              <View
                key={index}
                style={[
                  styles.dayCell,
                  { backgroundColor: theme.backgroundDefault },
                  index === adjustedIndex && { backgroundColor: theme.accent },
                  state.weeklyActivity[index] && index !== adjustedIndex && { borderColor: theme.accent, borderWidth: 1 },
                ]}
              >
                <ThemedText
                  style={[
                    styles.dayText,
                    { color: theme.textMuted },
                    index === adjustedIndex && { color: '#fff' },
                  ]}
                >
                  {day}
                </ThemedText>
              </View>
            ))}
          </View>

          <View style={[styles.streakCard, { backgroundColor: theme.backgroundDefault, borderColor: theme.border, borderLeftColor: theme.accent }]}>
            <View>
              <ThemedText style={styles.streakTitle}>Daily Streak</ThemedText>
              <ThemedText style={[styles.streakSubtitle, { color: theme.textMuted }]}>Complete mandatory tasks.</ThemedText>
            </View>
            <View style={styles.streakValue}>
              <ThemedText style={[styles.streakNumber, { color: theme.accent }]}>{state.streak}</ThemedText>
              <ThemedText style={[styles.streakDays, { color: theme.textMuted }]}>DAYS</ThemedText>
            </View>
          </View>

          <View style={[styles.trainingCard, { backgroundColor: theme.backgroundDefault, borderColor: theme.border, borderLeftColor: StatColors.physical.main }]}>
            <View style={styles.trainingHeader}>
              <ThemedText style={[styles.trainingTitle, { color: StatColors.physical.main }]}>TODAY'S TRAINING</ThemedText>
              <View style={[styles.badge, { backgroundColor: 'rgba(255,255,255,0.05)' }]}>
                <ThemedText style={[styles.badgeText, { color: theme.textMuted }]}>AI PLAN</ThemedText>
              </View>
            </View>
            <ThemedText style={styles.trainingDesc}>Upper Body - Push-ups, Dips, Plank</ThemedText>
            <Pressable
              style={({ pressed }) => [
                styles.startButton,
                {
                  backgroundColor: pressed ? 'rgba(248, 113, 113, 0.3)' : 'rgba(248, 113, 113, 0.2)',
                  borderColor: StatColors.physical.main,
                },
              ]}
            >
              <ThemedText style={[styles.startButtonText, { color: StatColors.physical.main }]}>START SESSION</ThemedText>
            </Pressable>
          </View>

          <View style={styles.tasksSection}>
            <View style={styles.tasksSectionHeader}>
              <ThemedText style={[styles.sectionTitle, { color: theme.textMuted }]}>TODAYS TASKS</ThemedText>
              <Pressable
                onPress={() => setShowAddTask(true)}
                style={({ pressed }) => [
                  styles.addButton,
                  { borderColor: theme.accent + '80', opacity: pressed ? 0.7 : 1 },
                ]}
              >
                <ThemedText style={[styles.addButtonText, { color: theme.accent }]}>+ New</ThemedText>
              </Pressable>
            </View>

            {state.tasks.map((task) => (
              <Pressable
                key={task.id}
                onPress={() => toggleTask(task.id)}
                onLongPress={() => handleDeleteTask(task.id)}
                style={({ pressed }) => [
                  styles.taskItem,
                  { backgroundColor: theme.backgroundDefault, borderColor: theme.border, opacity: pressed ? 0.8 : 1 },
                ]}
              >
                <View style={[styles.checkbox, { borderColor: task.completed ? theme.accent : theme.border, backgroundColor: task.completed ? theme.accent : 'transparent' }]}>
                  {task.completed && <Feather name="check" size={14} color="#fff" />}
                </View>
                <ThemedText style={[styles.taskText, task.completed && styles.taskCompleted, { color: task.completed ? theme.textMuted : theme.text }]}>
                  {task.title}
                </ThemedText>
              </Pressable>
            ))}
          </View>
        </Animated.View>
      </ScreenScrollView>

      <Modal visible={showAddTask} transparent animationType="fade">
        <Pressable style={styles.modalOverlay} onPress={() => setShowAddTask(false)}>
          <Pressable style={[styles.modalContent, { backgroundColor: theme.backgroundDefault }]} onPress={(e) => e.stopPropagation()}>
            <ThemedText style={styles.modalTitle}>Add New Task</ThemedText>
            <TextInput
              style={[styles.input, { backgroundColor: theme.backgroundRoot, borderColor: theme.border, color: theme.text }]}
              placeholder="Task title..."
              placeholderTextColor={theme.textMuted}
              value={newTaskTitle}
              onChangeText={setNewTaskTitle}
              autoFocus
            />
            <View style={styles.modalButtons}>
              <Pressable
                onPress={() => setShowAddTask(false)}
                style={[styles.modalButton, { backgroundColor: theme.backgroundSecondary }]}
              >
                <ThemedText>Cancel</ThemedText>
              </Pressable>
              <Pressable
                onPress={handleAddTask}
                style={[styles.modalButton, { backgroundColor: theme.accent }]}
              >
                <ThemedText style={{ color: '#fff' }}>Add Task</ThemedText>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.lg,
    zIndex: 10,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },
  headerLeft: {},
  nameRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Spacing.sm,
  },
  userName: {
    fontSize: 28,
    fontWeight: '700',
  },
  level: {
    fontSize: 18,
    fontWeight: '500',
  },
  rank: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.sm,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    gap: 2,
  },
  statLabel: {
    fontSize: 9,
    fontWeight: '700',
    opacity: 0.6,
    marginTop: 2,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  xpSection: {
    width: '100%',
  },
  xpLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  xpLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  xpContainer: {
    width: '100%',
    height: 8,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  xpFill: {
    height: '100%',
    borderRadius: BorderRadius.full,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
  },
  content: {
    paddingTop: Spacing.lg,
    gap: Spacing.lg,
  },
  weekGrid: {
    flexDirection: 'row',
    gap: 4,
  },
  dayCell: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
    borderRadius: BorderRadius.xs,
  },
  dayText: {
    fontSize: 10,
    fontWeight: '700',
  },
  streakCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderLeftWidth: 4,
  },
  streakTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  streakSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  streakValue: {
    alignItems: 'center',
  },
  streakNumber: {
    fontSize: 28,
    fontWeight: '700',
  },
  streakDays: {
    fontSize: 10,
    fontWeight: '700',
  },
  trainingCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderLeftWidth: 4,
  },
  trainingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  trainingTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.xs,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '500',
  },
  trainingDesc: {
    fontSize: 14,
    marginBottom: Spacing.md,
  },
  startButton: {
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
    alignItems: 'center',
  },
  startButtonText: {
    fontSize: 12,
    fontWeight: '700',
  },
  tasksSection: {
    gap: Spacing.md,
  },
  tasksSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  addButton: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
  },
  addButtonText: {
    fontSize: 12,
    fontWeight: '500',
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    gap: Spacing.md,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  taskText: {
    flex: 1,
    fontSize: 14,
  },
  taskCompleted: {
    textDecorationLine: 'line-through',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  modalContent: {
    width: '100%',
    maxWidth: 400,
    padding: Spacing.xl,
    borderRadius: BorderRadius.md,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: Spacing.lg,
    textAlign: 'center',
  },
  input: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    fontSize: 16,
    marginBottom: Spacing.lg,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  modalButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
  },
});
