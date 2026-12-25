import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Modal,
  FlatList,
  Alert,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { navigationActions } from './navigationActions';

const BLUE = '#6D28D9';
const LIGHT_BLUE_BG = '#F3E8FF';

const COUNTRIES = [
  'United States',
  'Canada',
  'Mexico',
  'United Kingdom',
  'Australia',
  'Germany',
  'France',
  'Spain',
  'Other',
];

export default function AboutYouScreen({ navigation, route }) {
  const { userFirstName, selectedGoals, ...previousData } = route?.params || {};

  const [sex, setSex] = useState(previousData.sex || 'Male');
  const [age, setAge] = useState(
    previousData.age ? String(previousData.age) : '',
  );
  const [country, setCountry] = useState(
    previousData.country || 'United States',
  );
  const [zipCode, setZipCode] = useState(previousData.zipCode || '');
  const [countryModalVisible, setCountryModalVisible] = useState(false);

  const canProceed =
    Boolean(sex) &&
    age.trim().length > 0 &&
    Boolean(country) &&
    zipCode.trim().length > 0;

  const handleInfoPress = () => {
    Alert.alert(
      'Which one should I choose?',
      'We use biological sex at birth and age as part of standard calorie and nutrition formulas. You can update this anytime in your profile settings.',
    );
  };

  const handleNext = () => {
    navigation.navigate('GoalWeightScreen', {
      ...route?.params,
      userFirstName,
      selectedGoals,
      sex,
      age: age.trim(),
      country,
      zipCode: zipCode.trim(),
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
          <Text style={styles.heading}>
            Tell us a little bit about yourself
          </Text>

          {/* Sex Selector */}
          <Text style={styles.label}>
            Please select which sex we should use to calculate your calorie
            needs:
          </Text>

          <View style={styles.sexRow}>
            {['Male', 'Female'].map(option => {
              const isSelected = sex === option;
              return (
                <Pressable
                  key={option}
                  onPress={() => setSex(option)}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: isSelected }}
                  style={[styles.sexCard, isSelected && styles.sexCardSelected]}
                >
                  <Text style={styles.sexText}>{option}</Text>
                  <View
                    style={[
                      styles.radioCircle,
                      isSelected && styles.radioCircleSelected,
                    ]}
                  >
                    {isSelected ? (
                      <Text style={styles.radioCheck}>✓</Text>
                    ) : null}
                  </View>
                </Pressable>
              );
            })}
          </View>

          <Pressable
            onPress={handleInfoPress}
            style={styles.infoRow}
          >
            <View style={styles.infoIcon}>
              <Text style={styles.infoIconText}>i</Text>
            </View>
            <Text style={styles.infoText}>Which one should I choose?</Text>
          </Pressable>

          {/* Age Input */}
          <Text style={[styles.label, styles.fieldSpacing]}>
            How old are you?
          </Text>
          <TextInput
            value={age}
            onChangeText={text => setAge(text.replace(/[^0-9]/g, ''))}
            placeholder="Age"
            placeholderTextColor="#9CA3AF"
            keyboardType="number-pad"
            maxLength={3}
            style={styles.input}
          />
          <Text style={styles.helperText}>
            We use sex at birth and age to calculate an accurate goal for you.
          </Text>

          {/* Country Dropdown */}
          <Text style={[styles.label, styles.fieldSpacing]}>
            Where do you live?
          </Text>
          <Pressable
            onPress={() => setCountryModalVisible(true)}
            style={styles.dropdown}
            accessibilityRole="button"
            accessibilityLabel="Select country"
          >
            <Text style={styles.dropdownText}>{country}</Text>
            <Text style={styles.dropdownArrow}>▼</Text>
          </Pressable>

          {/* ZIP / Postal Code */}
          <Text style={[styles.label, styles.fieldSpacing]}>
            ZIP/Postal Code
          </Text>
          <TextInput
            value={zipCode}
            onChangeText={setZipCode}
            placeholder="ZIP/Postal Code"
            placeholderTextColor="#9CA3AF"
            autoCapitalize="characters"
            style={styles.input}
          />
        </ScrollView>

        {/* Bottom Navigation Footer */}
        <View style={styles.footer}>
          <Pressable
            onPress={() => navigationActions.goBack(navigation, 'Goals')}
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

      {/* Country Picker Modal */}
      <Modal
        visible={countryModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setCountryModalVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setCountryModalVisible(false)}
        >
          <View style={styles.modalSheet}>
            <Text style={styles.modalTitle}>Select Country</Text>
            <FlatList
              data={COUNTRIES}
              keyExtractor={item => item}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => {
                    setCountry(item);
                    setCountryModalVisible(false);
                  }}
                  style={styles.modalItem}
                >
                  <Text
                    style={[
                      styles.modalItemText,
                      item === country && styles.modalItemSelected,
                    ]}
                  >
                    {item}
                  </Text>
                  {item === country ? (
                    <Text style={styles.modalCheck}>✓</Text>
                  ) : null}
                </Pressable>
              )}
            />
          </View>
        </Pressable>
      </Modal>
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
    backgroundColor: BLUE,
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
    width: '50%',
    height: '100%',
    backgroundColor: BLUE,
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
    marginBottom: 22,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#6B7280',
    lineHeight: 21,
    marginBottom: 10,
  },
  fieldSpacing: {
    marginTop: 24,
  },
  sexRow: {
    flexDirection: 'row',
    gap: 12,
  },
  sexCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F3F4F6',
    borderWidth: 2,
    borderColor: '#F3F4F6',
    borderRadius: 10,
    paddingHorizontal: 16,
    height: 58,
  },
  sexCardSelected: {
    backgroundColor: '#FFFFFF',
    borderColor: BLUE,
  },
  sexText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  radioCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#6B7280',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCircleSelected: {
    backgroundColor: BLUE,
    borderColor: BLUE,
  },
  radioCheck: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    lineHeight: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 8,
  },
  infoIcon: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#9CA3AF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoIconText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  infoText: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  input: {
    height: 54,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 16,
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    backgroundColor: '#FFFFFF',
  },
  helperText: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 8,
  },
  dropdown: {
    height: 54,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  dropdownArrow: {
    fontSize: 12,
    color: '#111827',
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
    backgroundColor: LIGHT_BLUE_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 22,
    color: BLUE,
    fontWeight: '600',
  },
  nextButton: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    backgroundColor: BLUE,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 28,
    maxHeight: '55%',
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  modalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  modalItemText: {
    fontSize: 16,
    color: '#111827',
  },
  modalItemSelected: {
    color: BLUE,
    fontWeight: '700',
  },
  modalCheck: {
    color: BLUE,
    fontSize: 16,
    fontWeight: '700',
  },
});
