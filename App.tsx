import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { EmbedMenu, HamburgerButton } from './components/EmbedMenu';
import { EmbedTabBar } from './components/EmbedTabBar';
import { EmbeddedWebsite } from './components/EmbeddedWebsite';
import { POIDH_EMBEDS } from './constants/embeds';
import { useBreakpoint } from './hooks/useBreakpoint';

export default function App() {
  const isDesktop = useBreakpoint() === 'desktop';
  const [activeId, setActiveId] = useState(POIDH_EMBEDS[0].id);
  const [menuOpen, setMenuOpen] = useState(false);

  const activeEmbed =
    POIDH_EMBEDS.find((embed) => embed.id === activeId) ?? POIDH_EMBEDS[0];

  return (
    <View style={styles.root}>
      <View style={styles.toolbar}>
        <View style={styles.toolbarLeft}>
          {!isDesktop && (
            <HamburgerButton onPress={() => setMenuOpen(true)} />
          )}
          <View style={styles.titleGroup}>
            <Text style={styles.title}>POIDH Bounties</Text>
            {!isDesktop && (
              <Text style={styles.activeLabel} numberOfLines={1}>
                {activeEmbed.title}
              </Text>
            )}
          </View>
        </View>

        <Pressable
          style={styles.openButton}
          onPress={() => Linking.openURL(activeEmbed.uri)}
        >
          <Text style={styles.openButtonText}>Open ↗</Text>
        </Pressable>
      </View>

      {isDesktop && (
        <View style={styles.tabsBar}>
          <EmbedTabBar activeId={activeId} onSelect={setActiveId} />
        </View>
      )}

      <View style={styles.embedArea}>
        <EmbeddedWebsite
          key={activeEmbed.uri}
          uri={activeEmbed.uri}
          title={activeEmbed.title}
          fill
        />
      </View>

      {!isDesktop && (
        <EmbedMenu
          visible={menuOpen}
          activeId={activeId}
          onClose={() => setMenuOpen(false)}
          onSelect={setActiveId}
        />
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#fff',
    ...(Platform.OS === 'web' && {
      height: '100vh' as unknown as number,
      overflow: 'hidden',
    }),
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e5e5',
    backgroundColor: '#fafafa',
  },
  toolbarLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 0,
    marginRight: 12,
  },
  titleGroup: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
  },
  activeLabel: {
    marginTop: 2,
    fontSize: 12,
    color: '#1761ff',
    fontWeight: '500',
  },
  openButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#1761ff14',
    flexShrink: 0,
  },
  openButtonText: {
    color: '#1761ff',
    fontWeight: '600',
    fontSize: 13,
  },
  tabsBar: {
    flexGrow: 0,
    flexShrink: 0,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e5e5',
  },
  embedArea: {
    flex: 1,
    minHeight: 0,
  },
});
