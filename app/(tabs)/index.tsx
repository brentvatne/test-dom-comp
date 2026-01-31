import { Image } from 'expo-image';
import { Alert, Platform, StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import WebDemo from '@/components/web-demo';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.container}>
        <ThemedText type="title">DOM Component Demo</ThemedText>
        <WebDemo
          initialCount={0}
          onCountChange={async (count) => {
            if (Platform.OS !== 'web') {
              Alert.alert('Count Changed', `New count: ${count}`);
            }
          }}
          dom={{ scrollEnabled: false, matchContents: true }}
        />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
