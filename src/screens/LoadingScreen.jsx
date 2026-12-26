import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Animated,
  SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Svg, { Line, Circle } from 'react-native-svg';

const ONBOARDING_KEY = '@vielty_completed_onboarding';
const SIGN_IN_KEY = '@vielty_is_signed_in';

export default function LoadingScreen({ navigation }) {
  const pulseAnim = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0.4,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();

    let isMounted = true;

    const checkAppFlags = async () => {
      try {
        const entries = await AsyncStorage.multiGet([
          ONBOARDING_KEY,
          SIGN_IN_KEY,
        ]);
        if (!isMounted) {
          return;
        }

        const flagMap = Object.fromEntries(entries);
        const completedOnboarding = flagMap[ONBOARDING_KEY] === 'true';
        const isSignedIn = flagMap[SIGN_IN_KEY] === 'true';

        // Adjust these routes if you want missing flags to go to Login/Onboarding.
        if (!completedOnboarding && !isSignedIn) {
          navigation.replace('Home');
        } else if (!completedOnboarding) {
          navigation.replace('Home');
        } else if (!isSignedIn) {
          navigation.replace('Home');
        } else {
          navigation.replace('Home');
        }
      } catch (error) {
        if (isMounted) {
          navigation.replace('Home');
        }
      }
    };

    checkAppFlags();

    return () => {
      isMounted = false;
      loop.stop();
    };
  }, [navigation, pulseAnim]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#6A1B9A"
      />

      {/* Center Section */}
      <View style={styles.centerContent}>
        <Text style={styles.logoText}>Vielty</Text>

        {/* Connected Nodes Graphic */}
        <View style={styles.graphicContainer}>
          <Svg
            width={200}
            height={220}
            viewBox="0 0 200 220"
          >
            {/* Connecting Diagonal Line */}
            <Line
              x1="60"
              y1="180"
              x2="140"
              y2="45"
              stroke="rgba(255, 255, 255, 0.35)"
              strokeWidth="2"
            />

            {/* Bottom-Left Node */}
            <Circle
              cx="60"
              cy="180"
              r="14"
              fill="#6A1B9A"
              stroke="rgba(255, 255, 255, 0.55)"
              strokeWidth="1.5"
            />

            {/* Middle Small Node */}
            <Circle
              cx="100"
              cy="112"
              r="4"
              fill="#6A1B9A"
              stroke="rgba(255, 255, 255, 0.7)"
              strokeWidth="1.5"
            />

            {/* Top-Right Outer Yellow/Gold Ring */}
            <Circle
              cx="140"
              cy="45"
              r="28"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="5"
            />

            {/* Top-Right Inner Node */}
            <Circle
              cx="140"
              cy="45"
              r="13"
              fill="#6A1B9A"
              stroke="rgba(255, 255, 255, 0.75)"
              strokeWidth="1.5"
            />
          </Svg>
        </View>
      </View>

      {/* Bottom Section */}
      <View style={styles.bottomContent}>
        <Animated.View style={[styles.loaderDot, { opacity: pulseAnim }]} />
        <Text style={styles.waitText}>Please Wait...</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6A1B9A',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 44,
    fontWeight: '700',
    letterSpacing: -0.5,
    marginBottom: 24,
  },
  graphicContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomContent: {
    alignItems: 'center',
    paddingBottom: 36,
  },
  loaderDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
    marginBottom: 24,
  },
  waitText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '400',
    opacity: 0.9,
  },
});
