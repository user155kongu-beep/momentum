import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, StyleSheet, Pressable, Vibration, Alert, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';
import Animated, { FadeInDown, useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';

import { ThemedText } from '@/components/ThemedText';
import { useTheme } from '@/hooks/useTheme';
import { useAppState } from '@/context/AppStateContext';
import { Spacing, BorderRadius } from '@/constants/theme';

type TimerMode = 'simple' | 'pomodoro';
type TimerState = 'idle' | 'running' | 'paused' | 'break';

export default function TimerScreen() {
  const { theme } = useTheme();
  const { addXP, addTimerSession } = useAppState();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();

  const [mode, setMode] = useState<TimerMode>('simple');
  const [timerState, setTimerState] = useState<TimerState>('idle');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [workDuration, setWorkDuration] = useState(25);
  const [breakDuration, setBreakDuration] = useState(5);
  const [cycles, setCycles] = useState(4);
  const [currentCycle, setCurrentCycle] = useState(1);
  const [totalFocusTime, setTotalFocusTime] = useState(0);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const vibrate = useCallback(() => {
    if (Platform.OS !== 'web') {
      Vibration.vibrate([0, 500, 200, 500]);
    }
  }, []);

  const handleTimerComplete = useCallback(() => {
    vibrate();
    
    if (mode === 'pomodoro') {
      if (timerState === 'running') {
        if (currentCycle < cycles) {
          setTimerState('break');
          setTimeLeft(breakDuration * 60);
        } else {
          completeSession();
        }
      } else if (timerState === 'break') {
        setCurrentCycle(prev => prev + 1);
        setTimerState('running');
        setTimeLeft(workDuration * 60);
      }
    } else {
      completeSession();
    }
  }, [mode, timerState, currentCycle, cycles, breakDuration, workDuration, vibrate]);

  const completeSession = useCallback(() => {
    const duration = Date.now() - startTimeRef.current;
    const minutes = Math.floor(duration / 60000);
    
    setTotalFocusTime(prev => prev + minutes);
    addXP(minutes * 2, 'focus');
    addTimerSession({
      duration: minutes,
      type: mode,
      completedAt: new Date(),
    });

    Alert.alert(
      'Session Complete!',
      `You focused for ${minutes} minutes. Great work!`,
      [{ text: 'OK' }]
    );

    resetTimer();
  }, [addXP, addTimerSession, mode]);

  const resetTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setTimerState('idle');
    setCurrentCycle(1);
    setTimeLeft(workDuration * 60);
  }, [workDuration]);

  useEffect(() => {
    if (timerState === 'running' || timerState === 'break') {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [timerState, handleTimerComplete]);

  useEffect(() => {
    if (timerState === 'idle') {
      setTimeLeft(workDuration * 60);
    }
  }, [workDuration, timerState]);

  const startTimer = () => {
    startTimeRef.current = Date.now();
    setTimerState('running');
    scale.value = withSpring(1.05, {}, () => {
      scale.value = withSpring(1);
    });
  };

  const pauseTimer = () => {
    setTimerState('paused');
  };

  const resumeTimer = () => {
    setTimerState('running');
  };

  const giveUp = () => {
    Alert.alert(
      'Give Up?',
      'Are you sure you want to end this session early?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Give Up', style: 'destructive', onPress: resetTimer },
      ]
    );
  };

  const adjustDuration = (type: 'work' | 'break' | 'cycles', delta: number) => {
    if (timerState !== 'idle') return;
    
    if (type === 'work') {
      setWorkDuration(prev => Math.max(5, Math.min(120, prev + delta)));
    } else if (type === 'break') {
      setBreakDuration(prev => Math.max(1, Math.min(30, prev + delta)));
    } else {
      setCycles(prev => Math.max(1, Math.min(10, prev + delta)));
    }
  };

  const progress = timerState === 'break' 
    ? (breakDuration * 60 - timeLeft) / (breakDuration * 60)
    : (workDuration * 60 - timeLeft) / (workDuration * 60);

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot, paddingTop: insets.top + Spacing.xl, paddingBottom: tabBarHeight + Spacing.xl }]}>
      <Animated.View entering={FadeInDown.duration(300)} style={styles.content}>
        <View style={styles.header}>
          <ThemedText style={[styles.title, { color: theme.accent }]}>DEEP WORK</ThemedText>
          <ThemedText style={[styles.subtitle, { color: theme.textMuted }]}>Focus Timer</ThemedText>
        </View>

        <View style={styles.modeToggle}>
          <Pressable
            onPress={() => timerState === 'idle' && setMode('simple')}
            style={[styles.modeButton, mode === 'simple' && { borderBottomColor: theme.accent, borderBottomWidth: 2 }]}
          >
            <ThemedText style={[styles.modeText, { color: mode === 'simple' ? theme.accent : theme.textMuted }]}>SIMPLE TIMER</ThemedText>
          </Pressable>
          <Pressable
            onPress={() => timerState === 'idle' && setMode('pomodoro')}
            style={[styles.modeButton, mode === 'pomodoro' && { borderBottomColor: theme.accent, borderBottomWidth: 2 }]}
          >
            <ThemedText style={[styles.modeText, { color: mode === 'pomodoro' ? theme.accent : theme.textMuted }]}>POMODORO</ThemedText>
          </Pressable>
        </View>

        <Animated.View style={[styles.timerContainer, animatedStyle]}>
          <View style={[styles.timerRing, { borderColor: theme.border }]}>
            <View style={[styles.progressRing, { borderColor: theme.accent, borderTopColor: 'transparent', transform: [{ rotate: `${progress * 360}deg` }] }]} />
            <View style={styles.timerInner}>
              <ThemedText style={[styles.timerLabel, { color: timerState === 'break' ? '#4ade80' : theme.accent }]}>
                {timerState === 'break' ? 'BREAK' : timerState === 'idle' ? 'READY' : 'FOCUS'}
              </ThemedText>
              <ThemedText style={styles.timerDisplay}>{formatTime(timeLeft)}</ThemedText>
              {mode === 'pomodoro' && (
                <ThemedText style={[styles.cycleText, { color: theme.textMuted }]}>
                  Cycle {currentCycle}/{cycles}
                </ThemedText>
              )}
            </View>
          </View>
        </Animated.View>

        {timerState === 'idle' && (
          <View style={styles.settings}>
            <View style={styles.settingRow}>
              <ThemedText style={[styles.settingLabel, { color: theme.textMuted }]}>WORK (MIN)</ThemedText>
              <View style={styles.settingControls}>
                <Pressable onPress={() => adjustDuration('work', -5)} style={[styles.adjustButton, { backgroundColor: theme.backgroundDefault }]}>
                  <Feather name="minus" size={20} color={theme.text} />
                </Pressable>
                <ThemedText style={styles.settingValue}>{workDuration}</ThemedText>
                <Pressable onPress={() => adjustDuration('work', 5)} style={[styles.adjustButton, { backgroundColor: theme.backgroundDefault }]}>
                  <Feather name="plus" size={20} color={theme.text} />
                </Pressable>
              </View>
            </View>

            {mode === 'pomodoro' && (
              <>
                <View style={styles.settingRow}>
                  <ThemedText style={[styles.settingLabel, { color: theme.textMuted }]}>BREAK (MIN)</ThemedText>
                  <View style={styles.settingControls}>
                    <Pressable onPress={() => adjustDuration('break', -1)} style={[styles.adjustButton, { backgroundColor: theme.backgroundDefault }]}>
                      <Feather name="minus" size={20} color={theme.text} />
                    </Pressable>
                    <ThemedText style={styles.settingValue}>{breakDuration}</ThemedText>
                    <Pressable onPress={() => adjustDuration('break', 1)} style={[styles.adjustButton, { backgroundColor: theme.backgroundDefault }]}>
                      <Feather name="plus" size={20} color={theme.text} />
                    </Pressable>
                  </View>
                </View>

                <View style={styles.settingRow}>
                  <ThemedText style={[styles.settingLabel, { color: theme.textMuted }]}>CYCLES</ThemedText>
                  <View style={styles.settingControls}>
                    <Pressable onPress={() => adjustDuration('cycles', -1)} style={[styles.adjustButton, { backgroundColor: theme.backgroundDefault }]}>
                      <Feather name="minus" size={20} color={theme.text} />
                    </Pressable>
                    <ThemedText style={styles.settingValue}>{cycles}</ThemedText>
                    <Pressable onPress={() => adjustDuration('cycles', 1)} style={[styles.adjustButton, { backgroundColor: theme.backgroundDefault }]}>
                      <Feather name="plus" size={20} color={theme.text} />
                    </Pressable>
                  </View>
                </View>
              </>
            )}
          </View>
        )}

        <View style={styles.controls}>
          {timerState === 'idle' ? (
            <Pressable
              onPress={startTimer}
              style={({ pressed }) => [
                styles.mainButton,
                { backgroundColor: pressed ? theme.accent + 'CC' : theme.accent },
              ]}
            >
              <Feather name="play" size={32} color="#fff" />
              <ThemedText style={styles.mainButtonText}>START</ThemedText>
            </Pressable>
          ) : (
            <View style={styles.activeControls}>
              {timerState === 'paused' ? (
                <Pressable
                  onPress={resumeTimer}
                  style={({ pressed }) => [
                    styles.controlButton,
                    { backgroundColor: pressed ? theme.accent + 'CC' : theme.accent },
                  ]}
                >
                  <Feather name="play" size={24} color="#fff" />
                </Pressable>
              ) : (
                <Pressable
                  onPress={pauseTimer}
                  style={({ pressed }) => [
                    styles.controlButton,
                    { backgroundColor: pressed ? '#eab308CC' : '#eab308' },
                  ]}
                >
                  <Feather name="pause" size={24} color="#fff" />
                </Pressable>
              )}
              <Pressable
                onPress={giveUp}
                style={({ pressed }) => [
                  styles.controlButton,
                  { backgroundColor: pressed ? '#ef4444CC' : '#ef4444' },
                ]}
              >
                <Feather name="x" size={24} color="#fff" />
              </Pressable>
            </View>
          )}
        </View>

        <View style={[styles.statsBar, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <View style={styles.statItem}>
            <Feather name="clock" size={16} color={theme.accent} />
            <ThemedText style={[styles.statValue, { color: theme.text }]}>{totalFocusTime}</ThemedText>
            <ThemedText style={[styles.statLabel, { color: theme.textMuted }]}>MIN TODAY</ThemedText>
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
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 12,
    marginTop: 4,
  },
  modeToggle: {
    flexDirection: 'row',
    gap: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  modeButton: {
    paddingBottom: Spacing.sm,
  },
  modeText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  timerContainer: {
    marginBottom: Spacing.xl,
  },
  timerRing: {
    width: 240,
    height: 240,
    borderRadius: 120,
    borderWidth: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressRing: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    borderWidth: 8,
  },
  timerInner: {
    alignItems: 'center',
  },
  timerLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: Spacing.sm,
  },
  timerDisplay: {
    fontSize: 56,
    fontWeight: '700',
  },
  cycleText: {
    fontSize: 12,
    marginTop: Spacing.sm,
  },
  settings: {
    width: '100%',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  settingControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  adjustButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingValue: {
    fontSize: 18,
    fontWeight: '700',
    width: 40,
    textAlign: 'center',
  },
  controls: {
    marginBottom: Spacing.xl,
  },
  mainButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing["2xl"],
    borderRadius: BorderRadius.full,
    gap: Spacing.sm,
  },
  mainButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 1,
  },
  activeControls: {
    flexDirection: 'row',
    gap: Spacing.lg,
  },
  controlButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsBar: {
    width: '100%',
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
