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
  Path,
  Line,
  Circle,
  Rect,
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
} from 'react-native-svg';
//import { NavigationController } from './NavigationController';

import { navigationActions } from './navigationActions';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_HORIZONTAL_PADDING = 20;
const CARD_INNER_WIDTH = SCREEN_WIDTH - CARD_HORIZONTAL_PADDING * 2 - 32;
const CHART_HEIGHT = 170;

export default function MaintainWeightScreen({ navigation, route }) {
  // Gentle wave oscillating around a steady target line (y = 85)
  const linePath = `
    M 12 86
    C 42 74, 65 96, 95 84
    C 122 73, 140 94, 168 85
    C 196 76, 218 96, 248 82
    C 272 72, 294 90, 315 84
  `;

  const areaPath = `${linePath} L 315 ${CHART_HEIGHT} L 12 ${CHART_HEIGHT} Z`;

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
          <Text style={styles.kicker}>The smart approach:</Text>
          <Text style={styles.headline}>
            Maintenance is{'\n'}about balance.
          </Text>
          <Text style={styles.subtitle}>
            A few pounds up or down from water, meals, and training is
            completely normal. We’ll help you stay locked in your healthy range.
          </Text>

          {/* Steady Range Chart Card */}
          <View style={styles.chartCard}>
            <Text style={styles.chartLabel}>Target maintenance range</Text>

            <View style={styles.chartWrapper}>
              <Svg
                width={CARD_INNER_WIDTH}
                height={CHART_HEIGHT}
                viewBox={`0 0 330 ${CHART_HEIGHT}`}
              >
                <Defs>
                  <SvgLinearGradient
                    id="maintainGrad"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <Stop
                      offset="0%"
                      stopColor="#FFFFFF"
                      stopOpacity="0.45"
                    />
                    <Stop
                      offset="65%"
                      stopColor="#C4B5FD"
                      stopOpacity="0.18"
                    />
                    <Stop
                      offset="100%"
                      stopColor="#7C3AED"
                      stopOpacity="0"
                    />
                  </SvgLinearGradient>
                </Defs>

                {/* Shaded Healthy Maintenance Band */}
                <Rect
                  x="12"
                  y="62"
                  width="303"
                  height="46"
                  rx="8"
                  fill="rgba(255,255,255,0.10)"
                />

                {/* Dashed Center Target Line */}
                <Line
                  x1="12"
                  y1="85"
                  x2="315"
                  y2="85"
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth="1.5"
                  strokeDasharray="5 6"
                />

                {/* Vertical Milestone Lines */}
                <Line
                  x1="105"
                  y1="14"
                  x2="105"
                  y2={CHART_HEIGHT - 14}
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                />
                <Line
                  x1="230"
                  y1="14"
                  x2="230"
                  y2={CHART_HEIGHT - 14}
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                />

                {/* Filled Gradient Area */}
                <Path
                  d={areaPath}
                  fill="url(#maintainGrad)"
                />

                {/* Main Steady Curve */}
                <Path
                  d={linePath}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Starting Point Halo + Dot */}
                <Circle
                  cx="12"
                  cy="86"
                  r="10"
                  fill="rgba(255,255,255,0.25)"
                />
                <Circle
                  cx="12"
                  cy="86"
                  r="5"
                  fill="#FFFFFF"
                />

                {/* End Point Dot */}
                <Circle
                  cx="315"
                  cy="84"
                  r="8"
                  fill="rgba(255,255,255,0.22)"
                />
                <Circle
                  cx="315"
                  cy="84"
                  r="4"
                  fill="#FFFFFF"
                />
              </Svg>
            </View>

            <View style={styles.chartAxisRow}>
              <Text style={styles.axisText}>Today</Text>
              <Text style={styles.axisText}>6 Months</Text>
            </View>
          </View>

          <Text style={styles.psText}>
            P.S. Consistency beats perfection. Keeping your habits steady is the
            real win! ✨
          </Text>
        </View>

        {/* Bottom Navigation Footer */}
        <View style={styles.footer}>
          <TouchableOpacity
            onPress={() => navigationActions.goBack(navigation)}
            style={styles.backButton}
            activeOpacity={0.7}
            accessibilityLabel="Go back"
          >
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={
              () => {
                navigationActions.goToNextGoalScreen(navigation, route);
              }
              //onContinue
              //</View> ? onContinue()
              //: NavigationController.goTo('NextOnboardingStep', {
              //  goal: 'maintain_weight',
              // })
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
