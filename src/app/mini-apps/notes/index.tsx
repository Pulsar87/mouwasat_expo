import React, { useState } from 'react';
import { Pressable, StyleSheet, View, FlatList } from 'react-native';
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

interface Note {
  id: string;
  title: string;
  preview: string;
  date: string;
}

export default function NotesScreen() {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState('all');
  
  const tabs: Tab[] = [
    { name: 'All', id: 'all' },
    { name: 'Favorites', id: 'favorites' },
    { name: 'Archived', id: 'archived' },
  ];

  const notes: Note[] = [
    { id: '1', title: 'Meeting Notes', preview: 'Discuss project timeline...', date: 'Today' },
    { id: '2', title: 'Shopping List', preview: 'Milk, eggs, bread...', date: 'Yesterday' },
    { id: '3', title: 'Ideas', preview: 'New feature concepts...', date: 'Last week' },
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
        <ThemedText type="subtitle">Notes</ThemedText>
        <Pressable style={styles.addButton}>
          <SymbolView 
            name={{ ios: 'plus', android: 'add', web: 'plus' }}
            tintColor={theme.text}
            size={24}
          />
        </Pressable>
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
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <ThemedView type="backgroundElement" style={styles.noteItem}>
            <ThemedText type="default" style={styles.noteTitle}>{item.title}</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">{item.preview}</ThemedText>
            <ThemedText type="small" themeColor="textSecondary" style={styles.noteDate}>{item.date}</ThemedText>
          </ThemedView>
        )}
      />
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
  addButton: {
    padding: Spacing.one,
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
  listContent: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.four,
    paddingBottom: Spacing.four,
    gap: Spacing.two,
  },
  noteItem: {
    padding: Spacing.three,
    borderRadius: Spacing.two,
    gap: Spacing.one,
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  noteDate: {
    marginTop: Spacing.one,
  },
});
