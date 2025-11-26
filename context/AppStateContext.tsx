import React, { createContext, useContext, useState, ReactNode, useCallback, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@momentum_app_state';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  isPermanent: boolean;
  category: 'physical' | 'work' | 'focus' | 'general';
}

export interface UserStats {
  physical: number;
  work: number;
  focus: number;
}

export interface TimerSession {
  id: string;
  duration: number;
  type: 'simple' | 'pomodoro';
  completedAt: string;
}

export interface DailyStats {
  date: string;
  focusMinutes: number;
  tasksCompleted: number;
  xpEarned: number;
}

export interface AppState {
  userName: string;
  level: number;
  xp: number;
  xpRequired: number;
  rank: string;
  streak: number;
  lastActiveDate: string;
  stats: UserStats;
  tasks: Task[];
  timerSessions: TimerSession[];
  weeklyActivity: boolean[];
  dailyStats: DailyStats[];
  totalFocusMinutes: number;
  totalTasksCompleted: number;
}

interface AppStateContextType {
  state: AppState;
  isLoading: boolean;
  addTask: (title: string, category?: Task['category']) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  addXP: (amount: number, category: keyof UserStats) => void;
  addTimerSession: (session: Omit<TimerSession, 'id'>) => void;
  setUserName: (name: string) => void;
  updateStreak: () => void;
  resetAllData: () => void;
  toggleTaskPermanent: (id: string) => void;
}

const getDefaultState = (): AppState => ({
  userName: 'User',
  level: 1,
  xp: 0,
  xpRequired: 150,
  rank: 'NOVICE',
  streak: 0,
  lastActiveDate: new Date().toISOString().split('T')[0],
  stats: {
    physical: 0,
    work: 0,
    focus: 0,
  },
  tasks: [
    { id: '1', title: 'Complete daily workout', completed: false, isPermanent: true, category: 'physical' },
    { id: '2', title: 'Deep work session (25 min)', completed: false, isPermanent: true, category: 'focus' },
  ],
  timerSessions: [],
  weeklyActivity: [false, false, false, false, false, false, false],
  dailyStats: [],
  totalFocusMinutes: 0,
  totalTasksCompleted: 0,
});

const getRankForLevel = (level: number): string => {
  if (level < 5) return 'NOVICE';
  if (level < 10) return 'APPRENTICE';
  if (level < 20) return 'WARRIOR';
  if (level < 35) return 'VETERAN';
  if (level < 50) return 'ELITE';
  return 'LEGEND';
};

const getTodayString = (): string => new Date().toISOString().split('T')[0];

const AppStateContext = createContext<AppStateContextType | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(getDefaultState());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadState();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      saveState(state);
    }
  }, [state, isLoading]);

  const loadState = async () => {
    try {
      const savedState = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedState) {
        const parsed = JSON.parse(savedState) as AppState;
        const today = getTodayString();
        
        if (parsed.lastActiveDate !== today) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayString = yesterday.toISOString().split('T')[0];
          
          let newStreak = parsed.streak;
          if (parsed.lastActiveDate === yesterdayString) {
            newStreak = parsed.streak;
          } else if (parsed.lastActiveDate !== today) {
            newStreak = 0;
          }
          
          const resetTasks = parsed.tasks.map(task => 
            task.isPermanent ? { ...task, completed: false } : task
          );
          
          const dayOfWeek = new Date().getDay();
          const dayIndex = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
          const newWeeklyActivity = [...parsed.weeklyActivity];
          newWeeklyActivity[dayIndex] = false;
          
          setState({
            ...parsed,
            lastActiveDate: today,
            streak: newStreak,
            tasks: resetTasks,
            weeklyActivity: newWeeklyActivity,
          });
        } else {
          setState(parsed);
        }
      }
    } catch (error) {
      console.error('Error loading state:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveState = async (newState: AppState) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
    } catch (error) {
      console.error('Error saving state:', error);
    }
  };

  const updateDailyStats = (prevState: AppState, xpGained: number = 0, tasksCompleted: number = 0, focusMinutes: number = 0): DailyStats[] => {
    const today = getTodayString();
    const existingStats = [...prevState.dailyStats];
    const todayIndex = existingStats.findIndex(s => s.date === today);
    
    if (todayIndex >= 0) {
      existingStats[todayIndex] = {
        ...existingStats[todayIndex],
        xpEarned: existingStats[todayIndex].xpEarned + xpGained,
        tasksCompleted: existingStats[todayIndex].tasksCompleted + tasksCompleted,
        focusMinutes: existingStats[todayIndex].focusMinutes + focusMinutes,
      };
    } else {
      existingStats.push({
        date: today,
        xpEarned: xpGained,
        tasksCompleted: tasksCompleted,
        focusMinutes: focusMinutes,
      });
    }
    
    return existingStats.slice(-30);
  };

  const addTask = useCallback((title: string, category: Task['category'] = 'general') => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      completed: false,
      isPermanent: false,
      category,
    };
    setState(prev => ({
      ...prev,
      tasks: [...prev.tasks, newTask],
    }));
  }, []);

  const toggleTask = useCallback((id: string) => {
    setState(prev => {
      const task = prev.tasks.find(t => t.id === id);
      if (!task) return prev;
      
      const updatedTasks = prev.tasks.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      );
      
      if (!task.completed) {
        const xpGain = 10;
        const newXP = prev.xp + xpGain;
        const statKey = task.category === 'general' ? 'work' : task.category;
        
        const today = getTodayString();
        const dayOfWeek = new Date().getDay();
        const dayIndex = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
        const newWeeklyActivity = [...prev.weeklyActivity];
        newWeeklyActivity[dayIndex] = true;
        
        const newDailyStats = updateDailyStats(prev, xpGain, 1, 0);
        
        if (newXP >= prev.xpRequired) {
          const newLevel = prev.level + 1;
          return {
            ...prev,
            tasks: updatedTasks,
            xp: newXP - prev.xpRequired,
            level: newLevel,
            xpRequired: Math.floor(prev.xpRequired * 1.2),
            rank: getRankForLevel(newLevel),
            stats: {
              ...prev.stats,
              [statKey]: prev.stats[statKey] + 1,
            },
            weeklyActivity: newWeeklyActivity,
            lastActiveDate: today,
            streak: prev.lastActiveDate !== today ? prev.streak + 1 : prev.streak,
            dailyStats: newDailyStats,
            totalTasksCompleted: prev.totalTasksCompleted + 1,
          };
        }
        return {
          ...prev,
          tasks: updatedTasks,
          xp: newXP,
          stats: {
            ...prev.stats,
            [statKey]: prev.stats[statKey] + 1,
          },
          weeklyActivity: newWeeklyActivity,
          lastActiveDate: today,
          streak: prev.lastActiveDate !== today ? prev.streak + 1 : prev.streak,
          dailyStats: newDailyStats,
          totalTasksCompleted: prev.totalTasksCompleted + 1,
        };
      }
      return { ...prev, tasks: updatedTasks };
    });
  }, []);

  const deleteTask = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.filter(task => task.id !== id),
    }));
  }, []);

  const toggleTaskPermanent = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.map(task =>
        task.id === id ? { ...task, isPermanent: !task.isPermanent } : task
      ),
    }));
  }, []);

  const addXP = useCallback((amount: number, category: keyof UserStats) => {
    setState(prev => {
      const newXP = prev.xp + amount;
      const focusMinutes = Math.floor(amount / 2);
      
      const today = getTodayString();
      const dayOfWeek = new Date().getDay();
      const dayIndex = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
      const newWeeklyActivity = [...prev.weeklyActivity];
      newWeeklyActivity[dayIndex] = true;
      
      const newDailyStats = updateDailyStats(prev, amount, 0, focusMinutes);
      
      if (newXP >= prev.xpRequired) {
        const newLevel = prev.level + 1;
        return {
          ...prev,
          xp: newXP - prev.xpRequired,
          level: newLevel,
          xpRequired: Math.floor(prev.xpRequired * 1.2),
          rank: getRankForLevel(newLevel),
          stats: {
            ...prev.stats,
            [category]: prev.stats[category] + Math.floor(amount / 5),
          },
          weeklyActivity: newWeeklyActivity,
          lastActiveDate: today,
          streak: prev.lastActiveDate !== today ? prev.streak + 1 : prev.streak,
          dailyStats: newDailyStats,
          totalFocusMinutes: prev.totalFocusMinutes + focusMinutes,
        };
      }
      return {
        ...prev,
        xp: newXP,
        stats: {
          ...prev.stats,
          [category]: prev.stats[category] + Math.floor(amount / 10),
        },
        weeklyActivity: newWeeklyActivity,
        lastActiveDate: today,
        streak: prev.lastActiveDate !== today ? prev.streak + 1 : prev.streak,
        dailyStats: newDailyStats,
        totalFocusMinutes: prev.totalFocusMinutes + focusMinutes,
      };
    });
  }, []);

  const addTimerSession = useCallback((session: Omit<TimerSession, 'id'>) => {
    const newSession: TimerSession = {
      ...session,
      id: Date.now().toString(),
    };
    setState(prev => ({
      ...prev,
      timerSessions: [...prev.timerSessions.slice(-100), newSession],
    }));
  }, []);

  const setUserName = useCallback((name: string) => {
    setState(prev => ({ ...prev, userName: name }));
  }, []);

  const updateStreak = useCallback(() => {
    setState(prev => {
      const today = getTodayString();
      const dayOfWeek = new Date().getDay();
      const dayIndex = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
      const newActivity = [...prev.weeklyActivity];
      newActivity[dayIndex] = true;
      
      return {
        ...prev,
        streak: prev.lastActiveDate !== today ? prev.streak + 1 : prev.streak,
        weeklyActivity: newActivity,
        lastActiveDate: today,
      };
    });
  }, []);

  const resetAllData = useCallback(async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setState(getDefaultState());
    } catch (error) {
      console.error('Error resetting data:', error);
    }
  }, []);

  return (
    <AppStateContext.Provider
      value={{
        state,
        isLoading,
        addTask,
        toggleTask,
        deleteTask,
        addXP,
        addTimerSession,
        setUserName,
        updateStreak,
        resetAllData,
        toggleTaskPermanent,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
}
