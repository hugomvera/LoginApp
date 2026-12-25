import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Pressable,
  Alert,
  StyleSheet,
  StatusBar,
} from 'react-native';

const BLUE = '#6D28D9';
const GREEN = '#27C26B';

export default function AccountCreatedScreen({ navigation, route }) {
  const {
    userFirstName = 'Hugo',
    dailyCalorieGoal = 2430,
    ...restParams
  } = route?.params || {};

  const [remindersEnabled, setRemindersEnabled] = useState(false);
  const [marketingEnabled, setMarketingEnabled] = useState(true);

  const formattedCalories = Number(dailyCalorieGoal).toLocaleString('en-US');

  const handleRecommendationsInfo = () => {
    Alert.alert(
      'How we make recommendations',
      'Your daily net goal is estimated using your selected goals, age, sex, and activity profile. You can adjust your targets anytime in settings.',
    );
  };

  const handleNext = () => {
    navigation.navigate('Home', {
      userFirstName,
      dailyCalorieGoal,
      remindersEnabled,
      marketingEnabled,
      ...restParams,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />

      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Account Created</Text>
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          <Text style={styles.heading}>Congratulations, {userFirstName}!</Text>
          <Text style={styles.subtitle}>
            Your custom plan is ready and you&apos;re one step closer to your
            goal weight.
          </Text>

          <Text style={styles.goalLabel}>Your daily net goal is:</Text>

          <View style={styles.goalValueRow}>
            <Text style={styles.calorieNumber}>{formattedCalories}</Text>
            <View style={styles.caloriePill}>
              <Text style={styles.caloriePillText}>Calories</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Reminders Option */}
          <Pressable
            onPress={() => setRemindersEnabled(prev => !prev)}
            style={styles.optionRow}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: remindersEnabled }}
          >
            <View
              style={[
                styles.circleCheck,
                remindersEnabled && styles.circleCheckSelected,
              ]}
            >
              {remindersEnabled ? (
                <Text style={styles.checkMark}>✓</Text>
              ) : null}
            </View>
            <Text style={styles.optionText}>
              Keep me on track with reminders
            </Text>
          </Pressable>

          {/* News & Offers Option */}
          <Pressable
            onPress={() => setMarketingEnabled(prev => !prev)}
            style={styles.optionRow}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: marketingEnabled }}
          >
            <View
              style={[
                styles.circleCheck,
                marketingEnabled && styles.circleCheckSelected,
              ]}
            >
              {marketingEnabled ? (
                <Text style={styles.checkMark}>✓</Text>
              ) : null}
            </View>
            <Text style={styles.optionText}>
              Send me the latest news, innovations and offers.
            </Text>
          </Pressable>
        </View>

        {/* Bottom Info & Next Button */}
        <View style={styles.bottomArea}>
          <Pressable
            onPress={handleRecommendationsInfo}
            style={styles.infoRow}
            accessibilityRole="button"
          >
            <View style={styles.infoIcon}>
              <Text style={styles.infoIconText}>i</Text>
            </View>
            <Text style={styles.infoText}>How we make recommendations</Text>
          </Pressable>

          <View style={styles.footer}>
            <Pressable
              onPress={handleNext}
              style={({ pressed }) => [
                styles.nextButton,
                pressed && styles.pressed,
              ]}
              accessibilityRole="button"
            >
              <Text style={styles.nextButtonText}>Next</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  header: {
    paddingTop: 14,
    paddingBottom: 10,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 64,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 14,
  },
  subtitle: {
    fontSize: 16,
    color: '#374151',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 20,
    paddingHorizontal: 8,
  },
  goalLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
  },
  goalValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 22,
  },
  calorieNumber: {
    fontSize: 28,
    fontWeight: '800',
    color: GREEN,
  },
  caloriePill: {
    backgroundColor: '#E5E7EB',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  caloriePillText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  divider: {
    height: 1,
    backgroundColor: '#9CA3AF',
    marginBottom: 28,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 24,
  },
  circleCheck: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#6B7280',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  circleCheckSelected: {
    backgroundColor: BLUE,
    borderColor: BLUE,
  },
  checkMark: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    lineHeight: 16,
  },
  optionText: {
    flex: 1,
    fontSize: 14,
    color: '#1F2937',
    lineHeight: 20,
  },
  bottomArea: {
    paddingTop: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 20,
  },
  infoIcon: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: '#6B7280',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoIconText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6B7280',
    lineHeight: 13,
  },
  infoText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    backgroundColor: '#FFFFFF',
  },
  nextButton: {
    height: 52,
    borderRadius: 26,
    backgroundColor: BLUE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.82,
  },
});
