import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { SymbolView } from 'expo-symbols';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface MiniApp {
  name: string;
  href: string;
  icon: string;
}

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Drawer({ isOpen, onClose }: DrawerProps) {
  const theme = useTheme();
  
  const miniApps: MiniApp[] = [
    { name: 'Calculator', href: '/mini-apps/calculator', icon: 'calculator' },
    { name: 'Notes', href: '/mini-apps/notes', icon: 'note.text' },
  ];

  return (
    <>
      {isOpen && (
        <Pressable 
          style={styles.overlay} 
          onPress={onClose}
          testID="drawer-overlay"
        />
      )}
      <ThemedView style={[styles.drawerContainer, !isOpen && styles.drawerClosed]}>
        <ThemedView type="backgroundElement" style={styles.header}>
          <ThemedText type="subtitle">Mini Apps</ThemedText>
          <Pressable onPress={onClose} style={styles.closeButton} testID="drawer-close">
            <SymbolView 
              name={{ ios: 'xmark', android: 'close', web: 'close' }}
              tintColor={theme.text}
              size={20}
            />
          </Pressable>
        </ThemedView>
        
        <ThemedView style={styles.appsList}>
          {miniApps.map((app) => (
            <Link 
              key={app.name} 
              href={app.href}
              asChild
            >
              <Pressable 
                onPress={onClose}
                style={({ pressed }) => [
                  styles.appItem,
                  pressed && styles.appItemPressed
                ]}
                testID={`drawer-app-${app.name.toLowerCase()}`}
              >
                <SymbolView 
                  name={{ ios: app.icon, android: 'star', web: 'star' }}
                  tintColor={theme.text}
                  size={24}
                />
                <ThemedText type="default" style={styles.appName}>{app.name}</ThemedText>
              </Pressable>
            </Link>
          ))}
        </ThemedView>
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 998,
  },
  drawerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: 280,
    zIndex: 999,
  },
  drawerClosed: {
    transform: [{ translateX: -280 }],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  closeButton: {
    padding: Spacing.one,
  },
  appsList: {
    paddingTop: Spacing.three,
    paddingHorizontal: Spacing.two,
  },
  appItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.two,
  },
  appItemPressed: {
    opacity: 0.7,
  },
  appName: {
    fontSize: 16,
  },
});
