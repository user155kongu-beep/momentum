import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';

import { ThemedText } from '@/components/ThemedText';
import { useTheme } from '@/hooks/useTheme';
import { useAppState } from '@/context/AppStateContext';
import { Spacing, BorderRadius } from '@/constants/theme';

export default function RewardsScreen() {
  const { theme, isDark } = useTheme();
  const { state } = useAppState();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();

  const streakProgress = Math.min((state.streak / 7) * 100, 100);
  const isUnlocked = state.streak >= 7;

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot, paddingTop: insets.top + Spacing.xl, paddingBottom: tabBarHeight + Spacing.xl }]}>
      <Animated.View entering={FadeInDown.duration(300)} style={styles.content}>
        <View style={styles.header}>
          <ThemedText style={[styles.title, { color: '#eab308' }]}>Supply Drop</ThemedText>
          <ThemedText style={[styles.subtitle, { color: theme.textMuted }]}>Weekly Streak Rewards</ThemedText>
        </View>

        <View style={[styles.crateCard, { backgroundColor: theme.backgroundDefault, borderColor: 'rgba(234, 179, 8, 0.2)' }]}>
          {!isUnlocked && (
            <View style={styles.lockOverlay}>
              <BlurView intensity={20} tint={isDark ? 'dark' : 'light'} style={StyleSheet.absoluteFill} />
              <View style={styles.lockContent}>
                <Feather name="lock" size={48} color={theme.textMuted} />
                <ThemedText style={[styles.lockedText, { color: theme.textMuted }]}>LOCKED</ThemedText>
              </View>
            </View>
          )}

          <View style={styles.crateContent}>
            <Feather name="package" size={64} color="#eab308" style={styles.crateIcon} />
            <ThemedText style={styles.crateName}>Mystery Crate</ThemedText>

            <View style={[styles.progressBar, { backgroundColor: theme.backgroundSecondary }]}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${streakProgress}%`,
                    backgroundColor: '#eab308',
                    shadowColor: '#eab308',
                  },
                ]}
              />
            </View>
            <ThemedText style={[styles.progressText, { color: theme.textMuted }]}>
              {state.streak}/7 Days Streak
            </ThemedText>

            <Pressable
              disabled={!isUnlocked}
              style={({ pressed }) => [
                styles.claimButton,
                {
                  backgroundColor: isUnlocked ? (pressed ? 'rgba(234, 179, 8, 0.3)' : 'rgba(234, 179, 8, 0.2)') : 'rgba(234, 179, 8, 0.1)',
                  borderColor: isUnlocked ? '#eab308' : 'rgba(234, 179, 8, 0.3)',
                  opacity: isUnlocked ? 1 : 0.5,
                },
              ]}
            >
              <ThemedText style={[styles.claimButtonText, { color: '#eab308' }]}>DECRYPT REWARD</ThemedText>
            </Pressable>
          </View>
        </View>

        <View style={[styles.infoCard, { borderColor: theme.border }]}>
          <ThemedText style={[styles.infoLabel, { color: 'rgba(234, 179, 8, 0.5)' }]}>SYSTEM LOG:</ThemedText>
          <ThemedText style={[styles.infoText, { color: theme.textMuted }]}>
            Awaiting sponsor keys for crate decryption. Continue streak protocol to be eligible for random drops (coupons, assets, discounts).
          </ThemedText>
          <View style={styles.statusRow}>
            <ThemedText style={[styles.statusLabel, { color: theme.textMuted }]}>STATUS:</ThemedText>
            <ThemedText style={[styles.statusValue, { color: isUnlocked ? '#4ade80' : '#ef4444' }]}>
              {isUnlocked ? 'READY' : 'PENDING'}
            </ThemedText>
          </View>
        </View>

        <View style={styles.rewardsList}>
          <ThemedText style={[styles.rewardsTitle, { color: theme.textMuted }]}>PAST REWARDS</ThemedText>
          
          <View style={[styles.rewardItem, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
            <Feather name="star" size={20} color="#eab308" />
            <View style={styles.rewardInfo}>
              <ThemedText style={styles.rewardName}>XP Boost</ThemedText>
              <ThemedText style={[styles.rewardDesc, { color: theme.textMuted }]}>2x XP for 24 hours</ThemedText>
            </View>
            <ThemedText style={[styles.rewardDate, { color: theme.textMuted }]}>Claimed</ThemedText>
          </View>

          <View style={[styles.rewardItem, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
            <Feather name="zap" size={20} color="#a855f7" />
            <View style={styles.rewardInfo}>
              <ThemedText style={styles.rewardName}>Power Hour</ThemedText>
              <ThemedText style={[styles.rewardDesc, { color: theme.textMuted }]}>Skip one mandatory task</ThemedText>
            </View>
            <ThemedText style={[styles.rewardDate, { color: theme.textMuted }]}>Available</ThemedText>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
  },
  content: {
    flex: 1,
    gap: Spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 12,
    marginTop: 4,
  },
  crateCard: {
    padding: Spacing["2xl"],
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    alignItems: 'center',
    overflow: 'hidden',
  },
  lockOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lockContent: {
    alignItems: 'center',
    gap: Spacing.sm,
  },
  lockedText: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 2,
  },
  crateContent: {
    alignItems: 'center',
    width: '100%',
  },
  crateIcon: {
    marginBottom: Spacing.lg,
  },
  crateName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: Spacing.lg,
  },
  progressBar: {
    width: '100%',
    height: 8,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
  },
  progressFill: {
    height: '100%',
    borderRadius: BorderRadius.full,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
  },
  progressText: {
    fontSize: 12,
    marginBottom: Spacing.lg,
  },
  claimButton: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
  },
  claimButtonText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  infoCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  infoLabel: {
    fontSize: 10,
    fontWeight: '500',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 11,
    lineHeight: 16,
    marginBottom: Spacing.sm,
  },
  statusRow: {
    flexDirection: 'row',
    gap: 4,
  },
  statusLabel: {
    fontSize: 10,
  },
  statusValue: {
    fontSize: 10,
    fontWeight: '700',
  },
  rewardsList: {
    gap: Spacing.md,
  },
  rewardsTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  rewardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    gap: Spacing.md,
  },
  rewardInfo: {
    flex: 1,
  },
  rewardName: {
    fontSize: 14,
    fontWeight: '600',
  },
  rewardDesc: {
    fontSize: 12,
    marginTop: 2,
  },
  rewardDate: {
    fontSize: 10,
    fontWeight: '500',
  },
});
