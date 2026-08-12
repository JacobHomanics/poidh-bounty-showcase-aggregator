import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { POIDH_EMBEDS } from '../constants/embeds';

type EmbedTabBarProps = {
  activeId: string;
  onSelect: (id: string) => void;
};

export function EmbedTabBar({ activeId, onSelect }: EmbedTabBarProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.tabsScroll}
      contentContainerStyle={styles.tabs}
    >
      {POIDH_EMBEDS.map((embed) => {
        const isActive = embed.id === activeId;

        return (
          <Pressable
            key={embed.id}
            style={[styles.tab, isActive && styles.tabActive]}
            onPress={() => onSelect(embed.id)}
          >
            <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
              {embed.title}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tabsScroll: {
    flexGrow: 0,
  },
  tabs: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#f0f0f0',
  },
  tabActive: {
    backgroundColor: '#1761ff',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#444',
  },
  tabTextActive: {
    color: '#fff',
  },
});
