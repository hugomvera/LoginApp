import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { navigationActions } from './navigationActions';

const PURPLE = '#6D28D9';
const PURPLE_SOFT = '#EDE9FE';

export default function GoalWeightScreen({ navigation, route }) {
  const previousData = route?.params || {};

  const [heightUnit, setHeightUnit] = useState(
    previousData.heightUnit || 'ft/in',
  );
  const [weightUnit, setWeightUnit] = useState(previousData.weightUnit || 'lb');

  const [heightFeet, setHeightFeet] = useState(
    previousData.heightFeet ? String(previousData.heightFeet) : '',
  );
  const [heightInches, setHeightInches] = useState(
    previousData.heightInches ? String(previousData.heightInches) : '',
  );
  const [heightCm, setHeightCm] = useState(
    previousData.heightCm ? String(previousData.heightCm) : '',
  );

  const [currentWeight, setCurrentWeight] = useState(
    previousData.currentWeight ? String(previousData.currentWeight) : '',
  );
  const [goalWeight, setGoalWeight] = useState(
    previousData.goalWeight ? String(previousData.goalWeight) : '',
  );

  const [focusedField, setFocusedField] = useState(null);

  const toggleHeightUnit = () => {
    setHeightUnit(prev => (prev === 'ft/in' ? 'cm' : 'ft/in'));
  };

  const toggleWeightUnit = () => {
    setWeightUnit(prev => (prev === 'lb' ? 'kg' : 'lb'));
  };

  const hasHeight =
    heightUnit === 'ft/in'
      ? heightFeet.trim().length > 0 || heightInches.trim().length > 0
      : heightCm.trim().length > 0;

  const canProceed =
    hasHeight &&
    currentWeight.trim().length > 0 &&
    goalWeight.trim().length > 0;

  const handleNext = () => {
    // if (!canProceed) {
    //   return;
    // }

    navigation.navigate('GoalWeightScreen', {
      ...previousData,
      heightUnit,
      heightFeet: heightFeet.trim(),
      heightInches: heightInches.trim(),
      heightCm: heightCm.trim(),
      weightUnit,
      currentWeight: currentWeight.trim(),
      goalWeight: goalWeight.trim(),
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header & Segmented Progress Bar */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>You</Text>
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
            <View
              style={[
                styles.progressSegment,
                styles.segmentMid,
                styles.segmentActive,
              ]}
            />
            <View
              style={[
                styles.progressSegment,
                styles.segmentMid,
                styles.segmentPartialWrap,
              ]}
            >
              <View style={styles.segmentPartialFill} />
            </View>
            <View style={[styles.progressSegment, styles.segmentTiny]} />
          </View>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.heading}>Just a few more questions</Text>

          {/* Height */}
          <Text style={styles.label}>How tall are you?</Text>
          {heightUnit === 'ft/in' ? (
            <View style={styles.row}>
              <TextInput
                value={heightFeet}
                onChangeText={v => setHeightFeet(v.replace(/[^0-9]/g, ''))}
                onFocus={() => setFocusedField('ft')}
                onBlur={() => setFocusedField(null)}
                placeholder="ft"
                placeholderTextColor="#9CA3AF"
                keyboardType="number-pad"
                maxLength={1}
                style={[
                  styles.input,
                  styles.flex,
                  focusedField === 'ft' && styles.inputFocused,
                ]}
              />
              <TextInput
                value={heightInches}
                onChangeText={v => setHeightInches(v.replace(/[^0-9]/g, ''))}
                onFocus={() => setFocusedField('in')}
                onBlur={() => setFocusedField(null)}
                placeholder="in"
                placeholderTextColor="#9CA3AF"
                keyboardType="number-pad"
                maxLength={2}
                style={[
                  styles.input,
                  styles.flex,
                  focusedField === 'in' && styles.inputFocused,
                ]}
              />
              <Pressable
                onPress={toggleHeightUnit}
                style={styles.unitButton}
                accessibilityRole="button"
              >
                <Text style={styles.unitButtonText}>ft/in</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.row}>
              <TextInput
                value={heightCm}
                onChangeText={v => setHeightCm(v.replace(/[^0-9]/g, ''))}
                onFocus={() => setFocusedField('cm')}
                onBlur={() => setFocusedField(null)}
                placeholder="cm"
                placeholderTextColor="#9CA3AF"
                keyboardType="number-pad"
                maxLength={3}
                style={[
                  styles.input,
                  styles.flex,
                  focusedField === 'cm' && styles.inputFocused,
                ]}
              />
              <Pressable
                onPress={toggleHeightUnit}
                style={styles.unitButton}
                accessibilityRole="button"
              >
                <Text style={styles.unitButtonText}>cm</Text>
              </Pressable>
            </View>
          )}

          {/* Current Weight */}
          <Text style={[styles.label, styles.fieldSpacing]}>
            How much do you weigh?
          </Text>
          <View style={styles.row}>
            <View
              style={[
                styles.inputWrapper,
                styles.flex,
                focusedField === 'currentWeight' && styles.inputFocused,
              ]}
            >
              <TextInput
                value={currentWeight}
                onChangeText={v => setCurrentWeight(v.replace(/[^0-9.]/g, ''))}
                onFocus={() => setFocusedField('currentWeight')}
                onBlur={() => setFocusedField(null)}
                placeholder="Weight"
                placeholderTextColor="#9CA3AF"
                keyboardType="decimal-pad"
                style={styles.innerInput}
              />
              {currentWeight.length > 0 ? (
                <Pressable
                  onPress={() => setCurrentWeight('')}
                  hitSlop={8}
                  accessibilityLabel="Clear current weight"
                >
                  <Text style={styles.clearIcon}>✕</Text>
                </Pressable>
              ) : null}
            </View>
            <Pressable
              onPress={toggleWeightUnit}
              style={styles.unitButton}
              accessibilityRole="button"
            >
              <Text style={styles.unitButtonText}>{weightUnit}</Text>
            </Pressable>
          </View>
          <Text style={styles.helperText}>
            It&apos;s OK to estimate, you can update later.
          </Text>

          {/* Goal Weight */}
          <Text style={[styles.label, styles.fieldSpacing]}>
            What&apos;s your goal weight?
          </Text>
          <View style={styles.row}>
            <View
              style={[
                styles.inputWrapper,
                styles.flex,
                focusedField === 'goalWeight' && styles.inputFocused,
              ]}
            >
              <TextInput
                value={goalWeight}
                onChangeText={v => setGoalWeight(v.replace(/[^0-9.]/g, ''))}
                onFocus={() => setFocusedField('goalWeight')}
                onBlur={() => setFocusedField(null)}
                placeholder="Goal weight"
                placeholderTextColor="#9CA3AF"
                keyboardType="decimal-pad"
                style={styles.innerInput}
              />
              {goalWeight.length > 0 ? (
                <Pressable
                  onPress={() => setGoalWeight('')}
                  hitSlop={8}
                  accessibilityLabel="Clear goal weight"
                >
                  <Text style={styles.clearIcon}>✕</Text>
                </Pressable>
              ) : null}
            </View>
            <View style={[styles.unitButton, styles.unitButtonMuted]}>
              <Text style={styles.unitButtonMutedText}>{weightUnit}</Text>
            </View>
          </View>
          <Text style={styles.helperText}>
            Don&apos;t worry. This doesn&apos;t affect your daily calorie goal
            and you can always change it later.
          </Text>
        </ScrollView>

        {/* Bottom Navigation Footer */}
        <View style={styles.footer}>
          <Pressable
            onPress={() => navigationActions.goBack(navigation, 'AboutYou')}
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.pressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Text style={styles.backArrow}>←</Text>
          </Pressable>

          <Pressable
            onPress={handleNext}
            disabled={!canProceed}
            style={({ pressed }) => [
              styles.nextButton,
              !canProceed && styles.nextButtonDisabled,
              pressed && canProceed && styles.pressed,
            ]}
            accessibilityRole="button"
          >
            <Text style={styles.nextButtonText}>Next</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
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
    backgroundColor: '#D1D5DB',
  },
  segmentActive: {
    backgroundColor: PURPLE,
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
  segmentPartialWrap: {
    overflow: 'hidden',
    flexDirection: 'row',
  },
  segmentPartialFill: {
    width: '75%',
    height: '100%',
    backgroundColor: PURPLE,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 24,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 24,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 10,
  },
  fieldSpacing: {
    marginTop: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    height: 54,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    backgroundColor: '#FFFFFF',
  },
  inputWrapper: {
    height: 54,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
  },
  innerInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    paddingVertical: 0,
  },
  inputFocused: {
    borderColor: PURPLE,
  },
  clearIcon: {
    fontSize: 15,
    color: '#6B7280',
    paddingLeft: 8,
  },
  unitButton: {
    height: 54,
    minWidth: 68,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: PURPLE_SOFT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unitButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: PURPLE,
  },
  unitButtonMuted: {
    backgroundColor: '#F3F4F6',
  },
  unitButtonMutedText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#6B7280',
  },
  helperText: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 17,
    marginTop: 8,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    backgroundColor: '#FFFFFF',
    gap: 14,
  },
  backButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: PURPLE_SOFT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 22,
    color: PURPLE,
    fontWeight: '600',
  },
  nextButton: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    backgroundColor: PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonDisabled: {
    opacity: 0.45,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.8,
  },
});
