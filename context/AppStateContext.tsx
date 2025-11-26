import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';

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
  completedAt: Date;
}

export interface AppState {
  userName: string;
  level: number;
  xp: number;
  xpRequired: number;
  rank: string;
  streak: number;
  stats: UserStats;
  tasks: Task[];
  timerSessions: TimerSession[];
  weeklyActivity: boolean[];
}

interface AppStateContextType {
  state: AppState;
  addTask: (title: string, category?: Task['category']) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  addXP: (amount: number, category: keyof UserStats) => void;
  addTimerSession: (session: Omit<TimerSession, 'id'>) => void;
  setUserName: (name: string) => void;
  updateStreak: () => void;
}

const defaultState: AppState = {
  userName: 'User',
  level: 1,
  xp: 45,
  xpRequired: 150,
  rank: 'NOVICE',
  streak: 3,
  stats: {
    physical: 12,
    work: 28,
    focus: 15,
  },
  tasks: [
    { id: '1', title: 'Complete daily workout', completed: false, isPermanent: true, category: 'physical' },
    { id: '2', title: 'Deep work session (25 min)', completed: true, isPermanent: true, category: 'focus' },
    { id: '3', title: 'Review project goals', completed: false, isPermanent: false, category: 'work' },
    { id: '4', title: 'Read for 20 minutes', completed: false, isPermanent: false, category: 'focus' },
  ],
  timerSessions: [],
  weeklyActivity: [true, true, true, false, false, false, false],
};

const getRankForLevel = (level: number): string => {
  if (level < 5) return 'NOVICE';
  if (level < 10) return 'APPRENTICE';
  if (level < 20) return 'WARRIOR';
  if (level < 35) return 'VETERAN';
  if (level < 50) return 'ELITE';
  return 'LEGEND';
};

const AppStateContext = createContext<AppStateContextType | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(defaultState);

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
      const updatedTasks = prev.tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      );
      const task = prev.tasks.find(t => t.id === id);
      if (task && !task.completed) {
        const xpGain = 10;
        const newXP = prev.xp + xpGain;
        const statKey = task.category === 'general' ? 'work' : task.category;
        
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

  const addXP = useCallback((amount: number, category: keyof UserStats) => {
    setState(prev => {
      const newXP = prev.xp + amount;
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
        };
      }
      return {
        ...prev,
        xp: newXP,
        stats: {
          ...prev.stats,
          [category]: prev.stats[category] + Math.floor(amount / 10),
        },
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
      timerSessions: [...prev.timerSessions, newSession],
    }));
  }, []);

  const setUserName = useCallback((name: string) => {
    setState(prev => ({ ...prev, userName: name }));
  }, []);

  const updateStreak = useCallback(() => {
    setState(prev => {
      const today = new Date().getDay();
      const newActivity = [...prev.weeklyActivity];
      newActivity[today === 0 ? 6 : today - 1] = true;
      return {
        ...prev,
        streak: prev.streak + 1,
        weeklyActivity: newActivity,
      };
    });
  }, []);

  return (
    <AppStateContext.Provider
      value={{
        state,
        addTask,
        toggleTask,
        deleteTask,
        addXP,
        addTimerSession,
        setUserName,
        updateStreak,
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
