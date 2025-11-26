import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { Platform, StyleSheet, View } from "react-native";
import { useTheme } from "@/hooks/useTheme";
import { BorderRadius } from "@/constants/theme";

import DashboardScreen from "@/screens/DashboardScreen";
import RewardsScreen from "@/screens/RewardsScreen";
import TimerScreen from "@/screens/TimerScreen";
import StatsScreen from "@/screens/StatsScreen";
import SettingsScreen from "@/screens/SettingsScreen";

export type MainTabParamList = {
  Dashboard: undefined;
  Rewards: undefined;
  Timer: undefined;
  Stats: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <Tab.Navigator
      initialRouteName="Dashboard"
      screenOptions={{
        tabBarActiveTintColor: theme.accent,
        tabBarInactiveTintColor: theme.tabIconDefault,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: "absolute",
          backgroundColor: Platform.select({
            ios: "transparent",
            android: theme.backgroundRoot,
            web: theme.backgroundRoot,
          }),
          borderTopWidth: 1,
          borderTopColor: theme.border,
          elevation: 0,
          height: Platform.OS === 'ios' ? 88 : 64,
          paddingBottom: Platform.OS === 'ios' ? 28 : 8,
          paddingTop: 8,
        },
        tabBarBackground: () =>
          Platform.OS === "ios" ? (
            <BlurView
              intensity={100}
              tint={isDark ? "dark" : "light"}
              style={StyleSheet.absoluteFill}
            />
          ) : null,
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View style={focused ? [styles.activeIcon, { backgroundColor: theme.accent + '15', borderColor: theme.accent }] : undefined}>
              <Feather name="grid" size={24} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Rewards"
        component={RewardsScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View style={focused ? [styles.activeIcon, { backgroundColor: theme.accent + '15', borderColor: theme.accent }] : undefined}>
              <Feather name="gift" size={24} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Timer"
        component={TimerScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View style={focused ? [styles.activeIcon, { backgroundColor: theme.accent + '15', borderColor: theme.accent }] : undefined}>
              <Feather name="clock" size={24} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Stats"
        component={StatsScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View style={focused ? [styles.activeIcon, { backgroundColor: theme.accent + '15', borderColor: theme.accent }] : undefined}>
              <Feather name="bar-chart-2" size={24} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View style={focused ? [styles.activeIcon, { backgroundColor: theme.accent + '15', borderColor: theme.accent }] : undefined}>
              <Feather name="settings" size={24} color={color} />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  activeIcon: {
    padding: 12,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
  },
});
