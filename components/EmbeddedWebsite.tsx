import { StyleSheet, View, ViewStyle } from 'react-native';
import { WebView } from 'react-native-webview';

type EmbeddedWebsiteProps = {
  uri: string;
  title?: string;
  height?: number;
  fill?: boolean;
  style?: ViewStyle;
  allow?: string;
};

export function EmbeddedWebsite({
  uri,
  title: _title = 'Embedded website',
  height,
  fill = false,
  style,
  allow = 'geolocation',
}: EmbeddedWebsiteProps) {
  return (
    <View
      style={[
        styles.container,
        fill ? styles.containerFill : height != null ? { height } : styles.containerFill,
        style,
      ]}
    >
      <WebView
        source={{ uri }}
        style={styles.webview}
        scrollEnabled
        allowsInlineMediaPlayback
        geolocationEnabled={allow.includes('geolocation')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    overflow: 'hidden',
  },
  containerFill: {
    flex: 1,
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});
