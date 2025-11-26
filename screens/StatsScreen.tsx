import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { ThemedText } from '@/components/ThemedText';
import { useTheme } from '@/hooks/useTheme';
import { useAppState } from '@/context/AppStateContext';
import { Spacing, BorderRadius, StatColors } from '@/constants/theme';

const WEEK_DATA = {
  workout: [45, 30, 0, 55, 40, 0, 0],
  focus: [120, 90, 60, 150, 80, 45, 30],
  screen: [4, 3.5, 5, 4.2, 3, 6, 2.5],
};

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export default function StatsScreen() {
  const { theme } = useTheme();
  const { state } = useAppState();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();

  const renderBarChart = (data: number[], color: string, maxValue: number) => {
    return (
      <View style={styles.chartContainer}>
        <View style={styles.barsContainer}>
          {data.map((value, index) => {
            const height = (value / maxValue) * 100;
            return (
              <View key={index} style={styles.barWrapper}>
                <View style={[styles.barBackground, { backgroundColor: theme.backgroundSecondary }]}>
                  <Animated.View
                    entering={FadeInUp.delay(index * 50).duration(300)}
                    style={[
                      styles.bar,
                      {
                        height: `${Math.max(height, 5)}%`,
                        backgroundColor: color,
                        shadowColor: color,
                      },
                    ]}
                  />
                </View>
                <ThemedText style={[styles.barLabel, { color: theme.textMuted }]}>{DAYS[index]}</ThemedText>
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      contentContainerStyle={{ paddingTop: insets.top + Spacing.xl, paddingBottom: tabBarHeight + Spacing.xl }}
    >
      <Animated.View entering={FadeInDown.duration(300)} style={styles.content}>
        <View style={[styles.profileCard, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <View style={[styles.avatar, { borderColor: theme.accent }]}>
            <ThemedText style={styles.avatarText}>{state.userName.charAt(0).toUpperCase()}</ThemedText>
          </View>
          <ThemedText style={styles.profileTitle}>Performance</ThemedText>
          <View style={styles.levelBadge}>
            <ThemedText style={[styles.levelText, { color: theme.accent }]}>Level {state.level} - {state.rank}</ThemedText>
          </View>
        </View>

        <View style={[styles.chartCard, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <View style={styles.chartHeader}>
            <ThemedText style={[styles.chartTitle, { color: StatColors.physical.main }]}>Physical Output</ThemedText>
            <ThemedText style={[styles.chartSubtitle, { color: theme.textMuted }]}>Total Reps</ThemedText>
          </View>
          {renderBarChart(WEEK_DATA.workout, StatColors.physical.main, 60)}
          <View style={styles.chartStats}>
            <View style={styles.chartStat}>
              <ThemedText style={[styles.chartStatValue, { color: StatColors.physical.main }]}>170</ThemedText>
              <ThemedText style={[styles.chartStatLabel, { color: theme.textMuted }]}>This Week</ThemedText>
            </View>
            <View style={styles.chartStat}>
              <ThemedText style={[styles.chartStatValue, { color: theme.text }]}>{state.stats.physical}</ThemedText>
              <ThemedText style={[styles.chartStatLabel, { color: theme.textMuted }]}>Total Points</ThemedText>
            </View>
          </View>
        </View>

        <View style={[styles.chartCard, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <View style={styles.chartHeader}>
            <ThemedText style={[styles.chartTitle, { color: StatColors.focus.main }]}>Deep Work Sessions</ThemedText>
            <ThemedText style={[styles.chartSubtitle, { color: theme.textMuted }]}>Focus Mins</ThemedText>
          </View>
          {renderBarChart(WEEK_DATA.focus, StatColors.focus.main, 180)}
          <View style={styles.chartStats}>
            <View style={styles.chartStat}>
              <ThemedText style={[styles.chartStatValue, { color: StatColors.focus.main }]}>575</ThemedText>
              <ThemedText style={[styles.chartStatLabel, { color: theme.textMuted }]}>Mins This Week</ThemedText>
            </View>
            <View style={styles.chartStat}>
              <ThemedText style={[styles.chartStatValue, { color: theme.text }]}>{state.stats.focus}</ThemedText>
              <ThemedText style={[styles.chartStatLabel, { color: theme.textMuted }]}>Total Points</ThemedText>
            </View>
          </View>
        </View>

        <View style={[styles.chartCard, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <View style={styles.chartHeader}>
            <ThemedText style={[styles.chartTitle, { color: '#eab308' }]}>Mobile Screen Time</ThemedText>
            <ThemedText style={[styles.chartSubtitle, { color: theme.textMuted }]}>Hrs/Day</ThemedText>
          </View>
          {renderBarChart(WEEK_DATA.screen, '#eab308', 8)}
          <View style={styles.chartStats}>
            <View style={styles.chartStat}>
              <ThemedText style={[styles.chartStatValue, { color: '#eab308' }]}>4.0</ThemedText>
              <ThemedText style={[styles.chartStatLabel, { color: theme.textMuted }]}>Avg Hrs/Day</ThemedText>
            </View>
            <View style={styles.chartStat}>
              <Feather name="trending-down" size={16} color="#4ade80" />
              <ThemedText style={[styles.chartStatLabel, { color: '#4ade80' }]}>-15% vs Last Week</ThemedText>
            </View>
          </View>
          <ThemedText style={[styles.chartNote, { color: theme.textMuted }]}>Data synced from Settings input.</ThemedText>
        </View>

        <View style={[styles.summaryCard, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <ThemedText style={styles.summaryTitle}>Weekly Summary</ThemedText>
          <View style={styles.summaryGrid}>
            <View style={[styles.summaryItem, { borderColor: theme.border }]}>
              <Feather name="check-circle" size={24} color={StatColors.focus.main} />
              <ThemedText style={styles.summaryValue}>{state.tasks.filter(t => t.completed).length}</ThemedText>
              <ThemedText style={[styles.summaryLabel, { color: theme.textMuted }]}>Tasks Done</ThemedText>
            </View>
            <View style={[styles.summaryItem, { borderColor: theme.border }]}>
              <Feather name="zap" size={24} color={theme.accent} />
              <ThemedText style={styles.summaryValue}>{state.streak}</ThemedText>
              <ThemedText style={[styles.summaryLabel, { color: theme.textMuted }]}>Day Streak</ThemedText>
            </View>
            <View style={[styles.summaryItem, { borderColor: theme.border }]}>
              <Feather name="star" size={24} color="#eab308" />
              <ThemedText style={styles.summaryValue}>{state.xp}</ThemedText>
              <ThemedText style={[styles.summaryLabel, { color: theme.textMuted }]}>XP Earned</ThemedText>
            </View>
          </View>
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
  profileCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    backgroundColor: 'rgba(128, 128, 128, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: '700',
  },
  profileTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  levelBadge: {
    marginTop: Spacing.sm,
  },
  levelText: {
    fontSize: 14,
    fontWeight: '500',
  },
  chartCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  chartTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  chartSubtitle: {
    fontSize: 10,
    fontWeight: '500',
  },
  chartContainer: {
    height: 120,
    marginBottom: Spacing.md,
  },
  barsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: '100%',
    paddingBottom: 20,
  },
  barWrapper: {
    flex: 1,
    alignItems: 'center',
    height: '100%',
  },
  barBackground: {
    width: 24,
    height: '100%',
    borderRadius: 4,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  bar: {
    width: '100%',
    borderRadius: 4,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
  },
  barLabel: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 4,
    position: 'absolute',
    bottom: 0,
  },
  chartStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: Spacing.md,
  },
  chartStat: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  chartStatValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  chartStatLabel: {
    fontSize: 10,
    fontWeight: '500',
  },
  chartNote: {
    fontSize: 10,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
  summaryCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: Spacing.lg,
    textAlign: 'center',
  },
  summaryGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryItem: {
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: '700',
  },
  summaryLabel: {
    fontSize: 10,
    fontWeight: '500',
    textAlign: 'center',
  },
});
