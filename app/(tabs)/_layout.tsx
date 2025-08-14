import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { HapticTab } from '@/components/HapticTab';
import { IconSymbol } from '@/components/ui/IconSymbol';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: true,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        // Hide the tab bar completely
        tabBarStyle: {
          display: 'none',
        },
        // Red header styling
        headerStyle: {
          backgroundColor: '#dc3545', // Red color
          height: 90, // Minimal height
        },
        headerTitleStyle: {
          color: 'white',
          fontSize: 18,
          fontWeight: '600',
        },
        headerTintColor: 'white', // For back button and other header elements
      }}>
      <Tabs.Screen
        name="landing"
        options={{
          title: 'DrepaData',
        }}
      />
      <Tabs.Screen
        name="ConsultationForm"
        options={{
          title: 'Consultation Médicale',
        }}
      />
    </Tabs>
  );
}