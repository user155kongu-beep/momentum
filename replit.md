# Momentum - Gamified Productivity App

## Overview
Momentum is a gamified productivity mobile app built with React Native/Expo that helps users track their focus time, manage tasks, and build healthy habits through a gaming-inspired interface.

## Current State
- **Phase**: Complete MVP with Offline Persistence
- **Status**: Fully functional with AsyncStorage offline persistence - all data saves locally

## Key Features

### Dashboard
- User profile with level, XP, and rank system
- Stats tracking (Physical, Work, Focus)
- 7-day streak calendar
- Daily training schedule
- Task management with add/edit/delete/complete

### Timer
- Simple timer mode (5-120 minutes)
- Pomodoro mode with customizable work/break cycles
- Visual progress ring
- Pause/resume functionality
- Session completion with XP rewards

### Rewards
- Weekly streak reward system
- Mystery crate unlock mechanism
- Past rewards display
- Progress tracking toward unlock

### Stats
- Weekly performance charts
- Bar graphs for workout, focus, and screen time
- Summary cards with key metrics
- Profile with level and rank display

### Settings
- Light/dark mode toggle
- 5 accent color themes (blue, gold, crimson, emerald, purple)
- User profile editing
- Notification preferences
- Permanent task management

## Project Architecture

```
/
├── App.tsx                 # Root app with providers
├── context/
│   └── AppStateContext.tsx # Global state management
├── screens/
│   ├── DashboardScreen.tsx
│   ├── RewardsScreen.tsx
│   ├── TimerScreen.tsx
│   ├── StatsScreen.tsx
│   └── SettingsScreen.tsx
├── navigation/
│   └── MainTabNavigator.tsx
├── components/
│   ├── ThemedText.tsx
│   ├── ThemedView.tsx
│   ├── ScreenScrollView.tsx
│   ├── ErrorBoundary.tsx
│   └── ErrorFallback.tsx
├── hooks/
│   ├── useTheme.ts
│   └── useScreenInsets.ts
├── constants/
│   └── theme.ts            # Colors, spacing, typography
└── assets/
    └── images/
```

## Tech Stack
- React Native with Expo SDK 54
- React Navigation 7 (bottom tabs)
- React Native Reanimated (animations)
- React Native Gesture Handler

## Design System
- **Colors**: 5 accent themes with dark/light mode
- **Typography**: System fonts with weight hierarchy
- **Spacing**: 8-point grid system
- **Cards**: Rounded corners with subtle borders

## User Preferences
- Prefer dark mode by default
- Gaming-inspired UI with stats and levels
- Minimal, clean interface

## Recent Changes
- November 2024: Initial MVP created
- Implemented all 5 main screens
- Added theme switching with accent colors
- Created gamification system (XP, levels, ranks)
