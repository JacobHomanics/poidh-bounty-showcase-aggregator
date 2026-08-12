import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { POIDH_EMBEDS } from '../constants/embeds';

type EmbedMenuProps = {
  visible: boolean;
  activeId: string;
  onClose: () => void;
  onSelect: (id: string) => void;
};

export function HamburgerButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.hamburger}
      accessibilityRole="button"
      accessibilityLabel="Open menu"
    >
      <View style={styles.hamburgerLine} />
      <View style={styles.hamburgerLine} />
      <View style={styles.hamburgerLine} />
    </Pressable>
  );
}

export function EmbedMenu({ visible, activeId, onClose, onSelect }: EmbedMenuProps) {
  if (!visible) {
    return null;
  }

  return (
    <View style={styles.overlay}>
      <Pressable style={styles.backdrop} onPress={onClose} />

      <View style={styles.drawer}>
        <View style={styles.drawerHeader}>
          <Text style={styles.drawerTitle}>Choose a view</Text>
          <Pressable onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeButtonText}>✕</Text>
          </Pressable>
        </View>

        <ScrollView style={styles.menuList}>
          {POIDH_EMBEDS.map((embed) => {
            const isActive = embed.id === activeId;

            return (
              <Pressable
                key={embed.id}
                style={[styles.menuItem, isActive && styles.menuItemActive]}
                onPress={() => {
                  onSelect(embed.id);
                  onClose();
                }}
              >
                <Text style={[styles.menuItemTitle, isActive && styles.menuItemTitleActive]}>
                  {embed.title}
                </Text>
                <Text style={styles.menuItemDescription} numberOfLines={2}>
                  {embed.description}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hamburger: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    marginRight: 10,
  },
  hamburgerLine: {
    width: 16,
    height: 2,
    backgroundColor: '#333',
    borderRadius: 1,
    marginVertical: 1.5,
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    zIndex: 100,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  drawer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: '85%',
    maxWidth: 320,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  drawerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e5e5',
    backgroundColor: '#fafafa',
  },
  drawerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
  },
  closeButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
  },
  closeButtonText: {
    fontSize: 14,
    color: '#444',
    fontWeight: '600',
  },
  menuList: {
    flex: 1,
  },
  menuItem: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  menuItemActive: {
    backgroundColor: '#1761ff0f',
  },
  menuItemTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111',
  },
  menuItemTitleActive: {
    color: '#1761ff',
  },
  menuItemDescription: {
    marginTop: 4,
    fontSize: 13,
    lineHeight: 18,
    color: '#666',
  },
});
