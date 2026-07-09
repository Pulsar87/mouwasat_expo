import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';
import { Link } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface Tab {
  name: string;
  id: string;
}

export default function CalculatorScreen() {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState('basic');
  
  const tabs: Tab[] = [
    { name: 'Basic', id: 'basic' },
    { name: 'Scientific', id: 'scientific' },
    { name: 'History', id: 'history' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Bar with Back Button */}
      <ThemedView type="backgroundElement" style={styles.topBar}>
        <Link href="/" asChild>
          <Pressable style={styles.backButton}>
            <SymbolView 
              name={{ ios: 'chevron.left', android: 'arrow-back', web: 'arrow-left' }}
              tintColor={theme.text}
              size={24}
            />
          </Pressable>
        </Link>
        <ThemedText type="subtitle">Calculator</ThemedText>
        <View style={styles.placeholder} />
      </ThemedView>

      {/* Tabs */}
      <ThemedView style={styles.tabsContainer}>
        {tabs.map((tab) => (
          <Pressable
            key={tab.id}
            onPress={() => setActiveTab(tab.id)}
            style={({ pressed }) => [
              styles.tab,
              activeTab === tab.id && styles.activeTab,
              pressed && styles.tabPressed,
            ]}
          >
            <ThemedText 
              type="default" 
              themeColor={activeTab === tab.id ? 'text' : 'textSecondary'}
            >
              {tab.name}
            </ThemedText>
          </Pressable>
        ))}
      </ThemedView>

      {/* Tab Content */}
      <ThemedView style={styles.content}>
        {activeTab === 'basic' && (
          <ThemedView style={styles.tabContent}>
            <ThemedText type="default">Basic Calculator View</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Standard arithmetic operations
            </ThemedText>
          </ThemedView>
        )}
        {activeTab === 'scientific' && (
          <ThemedView style={styles.tabContent}>
            <ThemedText type="default">Scientific Calculator View</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Advanced mathematical functions
            </ThemedText>
          </ThemedView>
        )}
        {activeTab === 'history' && (
          <ThemedView style={styles.tabContent}>
            <ThemedText type="default">History View</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Past calculations
            </ThemedText>
          </ThemedView>
        )}
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  backButton: {
    padding: Spacing.one,
  },
  placeholder: {
    width: 36,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.three,
    gap: Spacing.two,
  },
  tab: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.two,
    borderRadius: Spacing.two,
  },
  activeTab: {
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  tabPressed: {
    opacity: 0.7,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.four,
  },
  tabContent: {
    alignItems: 'center',
    gap: Spacing.two,
  },
});
