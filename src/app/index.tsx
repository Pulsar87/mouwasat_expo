import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Drawer } from '@/components/drawer';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function HomeScreen() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const theme = useTheme();

  return (
    <>
      <ThemedView style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          {/* Top Bar */}
          <ThemedView type="backgroundElement" style={styles.topBar}>
            <Pressable 
              onPress={() => setIsDrawerOpen(true)}
              style={styles.menuButton}
              testID="drawer-toggle"
            >
              <SymbolView 
                name={{ ios: 'line.3.horizontal', android: 'menu', web: 'menu' }}
                tintColor={theme.text}
                size={24}
              />
            </Pressable>
            <ThemedText type="subtitle">Welcome</ThemedText>
            <View style={styles.placeholder} />
          </ThemedView>

          {/* Hero Section */}
          <ThemedView style={styles.heroSection}>
            <ThemedText type="title" style={styles.title}>
              Mini Apps Hub
            </ThemedText>
            <ThemedText type="default" style={styles.description}>
              Select a mini app from the drawer menu to get started
            </ThemedText>
          </ThemedView>
        </SafeAreaView>
      </ThemedView>

      {/* Drawer */}
      <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.three,
    marginBottom: Spacing.two,
  },
  menuButton: {
    padding: Spacing.one,
  },
  placeholder: {
    width: 36,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  description: {
    textAlign: 'center',
    opacity: 0.7,
  },
});
