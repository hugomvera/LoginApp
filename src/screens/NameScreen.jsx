import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const PRIMARY_PURPLE = '#7C3AED';
const LIGHT_PURPLE = '#F3E8FF';

export default function WelcomeScreen() {
  const [firstName, setFirstName] = useState('');
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Welcome</Text>
        </View>

        {/* Progress Bar (5 segments) */}
        <View style={styles.progressContainer}>
          <View style={[styles.progressSegment, styles.progressActive]} />
          <View style={styles.progressSegment} />
          <View style={styles.progressSegment} />
          <View style={styles.progressSegment} />
          <View style={styles.progressSegment} />
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          <Text style={styles.title}>First, what can we call you?</Text>
          <Text style={styles.subtitle}>We'd like to get to know you. 🙂</Text>

          <Text style={styles.inputLabel}>Preferred first name</Text>
          <TextInput
            style={styles.input}
            value={firstName}
            onChangeText={setFirstName}
            autoFocus={true}
            selectionColor={PRIMARY_PURPLE}
            cursorColor={PRIMARY_PURPLE}
          />

          {/* Decorative Yellow Circles */}
          <View style={styles.circleContainer}>
            <View style={[styles.circle, styles.circleTop]} />
            <View style={[styles.circle, styles.circleBottom]} />
          </View>
        </View>

        {/* Footer / Bottom Bar */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.backButton}
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backArrow}>‹</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.nextButton}
            activeOpacity={0.8}
            onPress={() => {
              navigation.navigate('Goals', {
                userFirstName: firstName,
              });

              console.log('Next pressed:', firstName);
            }}
          >
            <Text style={styles.nextButtonText}>Next</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
    backgroundColor: '#FFFFFF',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 14,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  progressContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 6,
    marginTop: 8,
  },
  progressSegment: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E0E0E0',
  },
  progressActive: {
    backgroundColor: PRIMARY_PURPLE,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 28,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 32,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#777777',
    marginBottom: 10,
  },
  input: {
    height: 52,
    borderWidth: 1.5,
    borderColor: PRIMARY_PURPLE,
    borderRadius: 6,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#000000',
    backgroundColor: '#FFFFFF',
  },
  circleContainer: {
    flex: 1,
    alignItems: 'center',
    marginTop: 40,
  },
  circle: {
    position: 'absolute',
    borderWidth: 4,
    borderColor: '#FFCC33',
    backgroundColor: '#FFFFFF',
  },
  circleTop: {
    width: 66,
    height: 66,
    borderRadius: 33,
    top: 0,
    left: '42%',
  },
  circleBottom: {
    width: 66,
    height: 66,
    borderRadius: 33,
    top: 75,
    left: '58%',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    gap: 12,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: LIGHT_PURPLE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextButton: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    backgroundColor: PRIMARY_PURPLE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrow: {
    fontSize: 38,
    color: PRIMARY_PURPLE,
    fontWeight: '300',
    lineHeight: 42,
    textAlign: 'center',
    includeFontPadding: false,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
