import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { POIDH_EMBEDS } from '../constants/embeds';

type EmbedTabBarProps = {
  activeId: string;
  onSelect: (id: string) => void;
  compact?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function EmbedTabBar({
  activeId,
  onSelect,
  compact = false,
  style,
}: EmbedTabBarProps) {
  return (
    <View style={[styles.container, compact && styles.containerCompact, style]}>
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minWidth: 0,
    overflowX: 'auto',
    overflowY: 'hidden',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  containerCompact: {
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  tab: {
    flexShrink: 0,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#f0f0f0',
    cursor: 'pointer',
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
