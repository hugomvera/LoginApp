import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Svg, {
  Rect,
  Line,
  Text as SvgText,
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
} from 'react-native-svg';
import { NavigationController } from './NavigationController';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_HORIZONTAL_PADDING = 20;
const CARD_INNER_WIDTH = SCREEN_WIDTH - CARD_HORIZONTAL_PADDING * 2 - 32;
const CHART_HEIGHT = 170;

const NUTRIENTS = [
  { label: 'Vit D', fill: 0.88 },
  { label: 'Iron', fill: 0.72 },
  { label: 'B12', fill: 0.94 },
  { label: 'Mag', fill: 0.64 },
  { label: 'Vit C', fill: 0.98 },
];

export default function TrackVitaminIntakeScreen({ onBack, onContinue }) {
  const labelWidth = 48;
  const trackX = labelWidth + 8;
  const trackWidth = 248;
  const barHeight = 14;
  const rowGap = 30;
  const startY = 20;

  return (
    <LinearGradient
      colors={['#430E9D', '#5B21B6', '#7C3AED']}
      locations={[0, 0.55, 1]}
      style={styles.container}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor="#430E9D"
      />
      <SafeAreaView style={styles.safeArea}>
        {/* Header & Segmented Progress Bar */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Your Goals</Text>
          <View style={styles.progressRow}>
            <View
              style={[
                styles.progressSegment,
                styles.segmentTiny,
                styles.segmentActive,
              ]}
            />
            <View
              style={[
                styles.progressSegment,
                styles.segmentWide,
                styles.segmentActive,
              ]}
            />
            <View style={[styles.progressSegment, styles.segmentMid]} />
            <View style={[styles.progressSegment, styles.segmentMid]} />
            <View style={[styles.progressSegment, styles.segmentTiny]} />
          </View>
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          <Text style={styles.kicker}>Beyond just calories:</Text>
          <Text style={styles.headline}>
            Close the gaps{'\n'}you can’t always see.
          </Text>
          <Text style={styles.subtitle}>
            Hitting your macros is only half the story. Tracking daily vitamins
            and minerals helps catch quiet shortfalls before they drain your
            energy.
          </Text>

          {/* Daily Micronutrient Card */}
          <View style={styles.chartCard}>
            <Text style={styles.chartLabel}>Daily micronutrient balance</Text>

            <View style={styles.chartWrapper}>
              <Svg
                width={CARD_INNER_WIDTH}
                height={CHART_HEIGHT}
                viewBox={`0 0 330 ${CHART_HEIGHT}`}
              >
                <Defs>
                  <SvgLinearGradient
                    id="vitGrad"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="0"
                  >
                    <Stop
                      offset="0%"
                      stopColor="#C4B5FD"
                      stopOpacity="0.65"
                    />
                    <Stop
                      offset="100%"
                      stopColor="#FFFFFF"
                      stopOpacity="0.98"
                    />
                  </SvgLinearGradient>
                </Defs>

                {/* Vertical Daily Target Reference Line (100%) */}
                <Line
                  x1={trackX + trackWidth}
                  y1={10}
                  x2={trackX + trackWidth}
                  y2={CHART_HEIGHT - 10}
                  stroke="rgba(255,255,255,0.35)"
                  strokeWidth="1.5"
                  strokeDasharray="4 5"
                />

                {/* Nutrient Progress Rows */}
                {NUTRIENTS.map((item, idx) => {
                  const y = startY + idx * rowGap;
                  return (
                    <React.Fragment key={item.label}>
                      <SvgText
                        x={0}
                        y={y + 11}
                        fill="rgba(255,255,255,0.9)"
                        fontSize="12"
                        fontWeight="600"
                      >
                        {item.label}
                      </SvgText>

                      {/* Background Track */}
                      <Rect
                        x={trackX}
                        y={y}
                        width={trackWidth}
                        height={barHeight}
                        rx={7}
                        fill="rgba(255,255,255,0.16)"
                      />

                      {/* Filled Progress */}
                      <Rect
                        x={trackX}
                        y={y}
                        width={trackWidth * item.fill}
                        height={barHeight}
                        rx={7}
                        fill="url(#vitGrad)"
                      />
                    </React.Fragment>
                  );
                })}
              </Svg>
            </View>

            <View style={styles.chartAxisRow}>
              <Text style={styles.axisText}>0%</Text>
              <Text style={styles.axisText}>Daily target (100%)</Text>
            </View>
          </View>

          <Text style={styles.psText}>
            P.S. Food first, supplements second—spot the patterns before buying
            a shelf of bottles. 💊
          </Text>
        </View>

        {/* Bottom Navigation Footer */}
        <View style={styles.footer}>
          <TouchableOpacity
            onPress={() => (onBack ? onBack() : NavigationController.goBack())}
            style={styles.backButton}
            activeOpacity={0.7}
            accessibilityLabel="Go back"
          >
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              onContinue
                ? onContinue()
                : NavigationController.goTo('NextOnboardingStep', {
                    goal: 'track_vitamin_intake',
                  })
            }
            style={styles.continueButton}
            activeOpacity={0.85}
          >
            <Text style={styles.continueText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    justifyContent: 'space-between',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    alignItems: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 20,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: 8,
  },
  progressSegment: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  segmentActive: {
    backgroundColor: '#FFFFFF',
  },
  segmentTiny: {
    flex: 0.4,
  },
  segmentWide: {
    flex: 4,
  },
  segmentMid: {
    flex: 2.2,
  },
  content: {
    paddingHorizontal: 24,
    marginTop: 24,
  },
  kicker: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },
  headline: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '800',
    lineHeight: 40,
    marginBottom: 14,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 17,
    lineHeight: 24,
    marginBottom: 28,
  },
  chartCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderColor: 'rgba(255, 255, 255, 0.22)',
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  chartLabel: {
    color: 'rgba(255, 255, 255, 0.78)',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  chartWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 4,
  },
  chartAxisRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  axisText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  psText: {
    color: 'rgba(255, 255, 255, 0.92)',
    fontSize: 14,
    fontStyle: 'italic',
    lineHeight: 20,
    paddingHorizontal: 2,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
    paddingTop: 8,
  },
  backButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  backArrow: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '500',
  },
  continueButton: {
    flex: 1,
    height: 54,
    backgroundColor: '#FFFFFF',
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueText: {
    color: '#4C1D95',
    fontSize: 17,
    fontWeight: '700',
  },
});
