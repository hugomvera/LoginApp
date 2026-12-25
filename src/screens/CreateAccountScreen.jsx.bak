import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Linking,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { getData, createUser } from './GetData';

const BLUE = '#0B6EFD';
const PURPLE = '#6B3FA0';
const PURPLE_LIGHT = '#EFE9F7';
const LINK_BLUE = '#1A73E8';
const BORDER_GREY = '#D9D9D9';
const TEXT_DARK = '#1A1A1A';
const TEXT_MUTED = '#6B6B6B';

export default function CreateAccountScreen({ onSkip }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [emailFocused, setEmailFocused] = useState(true);
  const [doesAccountExist, setDoesAccountExist] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const navigation = useNavigation();

  const handleCreateAccount = async () => {
    if (submitting || !agreed || !email || !password) {
      return;
    }

    setSubmitting(true);
    setDoesAccountExist(false);

    try {
      const g = await getData();
      console.log(g);

      const g1 = await createUser(email, password);
      console.log(
        'called createUser function the following line is what it returns',
      );
      console.log(g1);

      if (g1?.created) {
        console.log('user was created');
        navigation.navigate('Login');
      } else {
        console.log('the user was not created');
        setDoesAccountExist(true);
      }
    } catch (err) {
      console.error('Error creating user:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Vielty</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Progress: 5 segments */}
        <View style={styles.progressRow}>
          {[0, 1, 2, 3, 4].map(i => (
            <View
              key={i}
              style={[
                styles.progressSegment,
                i < 4 ? styles.progressFilled : styles.progressEmpty,
              ]}
            />
          ))}
        </View>

        <Text style={styles.heading}>Almost done! Create your account.</Text>

        {/* Email */}
        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={[styles.input, emailFocused && styles.inputFocused]}
          value={email}
          onChangeText={text => {
            setEmail(text);
            if (doesAccountExist) setDoesAccountExist(false);
          }}
          onFocus={() => setEmailFocused(true)}
          onBlur={() => setEmailFocused(false)}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        {/* Password */}
        <Text style={[styles.label, styles.labelSpaced]}>Password</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={text => {
            setPassword(text);
            if (doesAccountExist) setDoesAccountExist(false);
          }}
          secureTextEntry
        />
        <Text style={styles.helper}>10 characters minimum</Text>

        {/* Checkbox row */}
        <View style={styles.checkRow}>
          <TouchableOpacity
            onPress={() => setAgreed(!agreed)}
            style={[styles.checkbox, agreed && styles.checkboxChecked]}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: agreed }}
          >
            {agreed && <View style={styles.checkboxDot} />}
          </TouchableOpacity>
          <Text style={styles.checkText}>
            I agree to Vielty's{' '}
            <Text
              style={styles.link}
              onPress={() => Linking.openURL('https://www.vielty.com/terms')}
            >
              Terms & Conditions
            </Text>{' '}
            and{' '}
            <Text
              style={styles.link}
              onPress={() => Linking.openURL('https://www.vielty.com/privacy')}
            >
              Privacy Policy
            </Text>
          </Text>
        </View>

        {/* Legal note */}
        <Text style={styles.legalNote}>
          Your Sign in with email address will be used to forward critical
          account and security updates to your email. Please ensure this
          connection remains activated in order to receive these messages.
        </Text>

        {/* Skip / continue without account */}
        <TouchableOpacity
          onPress={onSkip}
          style={styles.skipButton}
        >
          <Text style={styles.skipText}>
            Use app without registering account
          </Text>
        </TouchableOpacity>

        {doesAccountExist && (
          <TouchableOpacity
            onPress={() => navigation.navigate('Login')}
            style={styles.skipButton}
          >
            <Text style={styles.skipToLogin}>
              The account already exist Click Here To Login
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.backButton}
          accessibilityLabel="Back"
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.nextButton,
            (!agreed || !email || !password || submitting) &&
              styles.nextDisabled,
          ]}
          disabled={!agreed || !email || !password || submitting}
          onPress={handleCreateAccount}
        >
          <Text style={styles.nextText}>
            {submitting ? 'Creating...' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },

  header: {
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { fontSize: 17, fontWeight: '600', color: TEXT_DARK },

  scrollContent: { paddingHorizontal: 24, paddingBottom: 24 },

  progressRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 8,
    marginBottom: 36,
  },
  progressSegment: { flex: 1, height: 4, borderRadius: 2 },
  progressFilled: { backgroundColor: BLUE },
  progressEmpty: { backgroundColor: '#C9CDD4' },

  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: TEXT_DARK,
    marginBottom: 28,
  },

  label: {
    fontSize: 15,
    fontWeight: '600',
    color: TEXT_MUTED,
    marginBottom: 8,
  },
  labelSpaced: { marginTop: 20 },

  input: {
    height: 52,
    borderWidth: 1.5,
    borderColor: BORDER_GREY,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    color: TEXT_DARK,
  },
  inputFocused: { borderColor: PURPLE },

  helper: { fontSize: 13, color: TEXT_MUTED, marginTop: 8 },

  checkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 28,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: TEXT_MUTED,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 1,
  },
  checkboxChecked: { borderColor: PURPLE },
  checkboxDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: PURPLE,
  },

  checkText: { flex: 1, fontSize: 14, lineHeight: 20, color: TEXT_DARK },
  link: { color: LINK_BLUE, fontWeight: '500' },

  legalNote: {
    fontSize: 11.5,
    lineHeight: 16,
    color: TEXT_MUTED,
    textAlign: 'center',
    marginTop: 28,
    paddingHorizontal: 8,
  },

  skipButton: {
    marginTop: 24,
    alignItems: 'center',
    paddingVertical: 8,
  },
  skipText: {
    fontSize: 12,
    color: TEXT_MUTED,
    textDecorationLine: 'underline',
  },
  skipToLogin: {
    fontSize: 15,
    color: 'red',
    textDecorationLine: 'underline',
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E5E5E5',
    gap: 12,
  },
  backButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: PURPLE_LIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: { fontSize: 20, color: PURPLE },

  nextButton: {
    flex: 1,
    height: 48,
    borderRadius: 24,
    backgroundColor: PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextDisabled: { opacity: 0.4 },
  nextText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
