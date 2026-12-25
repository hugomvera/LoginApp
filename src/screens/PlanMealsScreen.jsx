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
import { navigationActions } from './navigationActions';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_HORIZONTAL_PADDING = 20;
const CARD_INNER_WIDTH = SCREEN_WIDTH - CARD_HORIZONTAL_PADDING * 2 - 32;
const CHART_HEIGHT = 170;

const DAYS = [
  { label: 'M', height: 112 },
  { label: 'T', height: 98 },
  { label: 'W', height: 88 },
  { label: 'T', height: 106 },
  { label: 'F', height: 84 },
  { label: 'S', height: 74 },
  { label: 'S', height: 120 },
];

export default function PlanMealsScreen({
  navigation,
  route,
  onBack,
  onContinue,
}) {
  const barWidth = 24;
  const gap = 18;
  const totalWidth = DAYS.length * barWidth + (DAYS.length - 1) * gap;
  const startX = (330 - totalWidth) / 2;
  const baselineY = 140;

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
          <Text style={styles.kicker}>Prep once, win all week:</Text>
          <Text style={styles.headline}>
            Take the guesswork{'\n'}out of eating.
          </Text>
          <Text style={styles.subtitle}>
            When meals are mapped out ahead of time, busy nights stop turning
            into last-minute stress. Start with a few reliable anchors and build
            from there.
          </Text>

          {/* Weekly Prep Rhythm Card */}
          <View style={styles.chartCard}>
            <Text style={styles.chartLabel}>Weekly meal readiness</Text>

            <View style={styles.chartWrapper}>
              <Svg
                width={CARD_INNER_WIDTH}
                height={CHART_HEIGHT}
                viewBox={`0 0 330 ${CHART_HEIGHT}`}
              >
                <Defs>
                  <SvgLinearGradient
                    id="barGrad"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <Stop
                      offset="0%"
                      stopColor="#FFFFFF"
                      stopOpacity="0.95"
                    />
                    <Stop
                      offset="100%"
                      stopColor="#C4B5FD"
                      stopOpacity="0.35"
                    />
                  </SvgLinearGradient>
                </Defs>

                {/* Horizontal Goal Line */}
                <Line
                  x1="16"
                  y1="42"
                  x2="314"
                  y2="42"
                  stroke="rgba(255,255,255,0.32)"
                  strokeWidth="1.5"
                  strokeDasharray="5 6"
                />

                {/* Baseline */}
                <Line
                  x1="16"
                  y1={baselineY}
                  x2="314"
                  y2={baselineY}
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="1.5"
                />

                {/* Day Bars */}
                {DAYS.map((day, idx) => {
                  const x = startX + idx * (barWidth + gap);
                  const y = baselineY - day.height;
                  return (
                    <React.Fragment key={`${day.label}-${idx}`}>
                      <Rect
                        x={x}
                        y={y}
                        width={barWidth}
                        height={day.height}
                        rx={8}
                        fill="url(#barGrad)"
                      />
                      <SvgText
                        x={x + barWidth / 2}
                        y={baselineY + 20}
                        fill="rgba(255,255,255,0.88)"
                        fontSize="12"
                        fontWeight="600"
                        textAnchor="middle"
                      >
                        {day.label}
                      </SvgText>
                    </React.Fragment>
                  );
                })}
              </Svg>
            </View>

            <View style={styles.chartAxisRow}>
              <Text style={styles.axisText}>Batch prep</Text>
              <Text style={styles.axisText}>Stress-free week</Text>
            </View>
          </View>

          <Text style={styles.psText}>
            P.S. You don’t need seven different recipes—repeat your favorites
            and save your energy! 🍱
          </Text>
        </View>

        {/* Bottom Navigation Footer */}
        <View style={styles.footer}>
          <TouchableOpacity
            onPress={() =>
              onBack ? onBack() : navigationActions.goBack(navigation)
            }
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
                : navigationActions.goToNextGoalScreen(navigation, route, {
                    goal: 'plan_meals',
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
