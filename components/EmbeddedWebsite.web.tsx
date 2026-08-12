import { StyleSheet, View, ViewStyle } from 'react-native';

type EmbeddedWebsiteProps = {
  uri: string;
  title?: string;
  height?: number;
  fill?: boolean;
  style?: ViewStyle;
  allow?: string;
  scrolling?: 'auto' | 'yes' | 'no';
};

export function EmbeddedWebsite({
  uri,
  title = 'Embedded website',
  height,
  fill = false,
  style,
  allow = 'geolocation',
  scrolling = 'auto',
}: EmbeddedWebsiteProps) {
  return (
    <View
      style={[
        styles.container,
        fill ? styles.containerFill : height != null ? { height } : styles.containerFill,
        style,
      ]}
    >
      <iframe
        src={uri}
        title={title}
        allow={allow}
        scrolling={scrolling}
        style={iframeStyle}
      />
    </View>
  );
}

const iframeStyle = {
  width: '100%',
  height: '100%',
  margin: 0,
  padding: 0,
  border: 'none',
  overflow: 'hidden',
  userSelect: 'none',
} as const;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    overflow: 'hidden',
  },
  containerFill: {
    flex: 1,
  },
});
