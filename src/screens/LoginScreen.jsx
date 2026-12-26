//this is fo rthe login screen
//self explanatory just Text and View
//Text is for text
//Viw is technically like a screen or a window
//StyleSheet if for styling
//TextInput is for the textinput box
//prettier-ignore
import {
  Text,
  Pressable,
  View,
  StyleSheet,
  TextInput,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
//icons from feather

//import useState is for the hook
//it will create a const with array in that array
//there will be const and a set fucntion
//when the const changes the set fucntion changes
import { useState } from 'react';
//this is for the icons

//SafeAreaView makes it so it stays in a safe area of the phone
//(SafeAreaProvider belongs at the app root in App.js, not nested per screen)
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';

//this is for the google logo
// import { GoogleLogo } from './GoogleLogo';

//this is for the apple logo import fucntion
// import { AppleLogo } from './AppleLogo';

//facebook logo component (same pattern as GoogleLogo / AppleLogo)
// import { FacebookLogo } from './FacebookLogo';

//this is for the get calls fetch in javascript
import { getData, getUser } from './GetData';

import { useNavigation } from '@react-navigation/native';

//this is the default function
//it is a lambda function

const LoginScreen = () => {
  //this is the navigation object used for noavition
  //might want to pass to the lgoin in scree the navigion obejct itself
  const navigation = useNavigation();

  const handleBack = () => {
    const state = navigation.getState();
    console.log('chevron pressed', {
      canGoBack: navigation.canGoBack(),
      routes: state?.routeNames,
    });

    if (navigation.canGoBack()) {
      navigation.goBack();
    } else if (state?.routeNames?.includes('Details')) {
      navigation.navigate('Details');
    }
  };

  //this will be for the email (empty initial state so placeholder shows cleanly)
  const [emailText, onChangeText] = useState('');
  //this will be for the password (empty initial state so secureTextEntry doesn't mask placeholder text)
  const [pass, onPassChange] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async () => {
    const trimmedEmail = emailText.trim();
    if (!trimmedEmail || !pass) {
      setErrorMessage('Email and password combo is wrong.');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);
    try {
      const g = await getData();
      console.log(g);
      const g1 = await getUser(trimmedEmail, pass);
      console.log(g1);

      const isAuthenticated =
        g1 === true || g1?.authenticated === true || g1?.success === true;

      if (isAuthenticated) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Details' }],
        });
      } else {
        setErrorMessage('Email and password combo is wrong.');
      }
    } catch (err) {
      console.error(err);
      setErrorMessage('Email and password combo is wrong.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'bottom']}
    >
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/*this is just the text that says hello to test*/}

          {/*TODO cheveron and the text need to be in one line aka one row*/}

          {/* TODO this is just the text that says hello to test*/}

          <View style={styles.rowContainer}>
            <Pressable
              onPress={handleBack}
              hitSlop={12}
              style={styles.backButton}
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <ChevronLeft
                size={24}
                color="#000000"
              />
            </Pressable>

            <Text style={styles.title}>Log In</Text>
            <View style={styles.headerSpacer} />
          </View>

          <View style={styles.formSection}>
            <View style={styles.fieldGroup}>
              <Text style={styles.AboveFillText}>Email Address</Text>
              <TextInput
                style={styles.textInput}
                onChangeText={onChangeText}
                value={emailText}
                placeholder="Email"
                placeholderTextColor="#7a7a7a"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                textContentType="emailAddress"
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.AboveFillText}>Password</Text>
              <TextInput
                secureTextEntry={true}
                style={styles.textInput}
                onChangeText={onPassChange}
                value={pass}
                placeholder="Type in Password"
                placeholderTextColor="#7a7a7a"
                autoCapitalize="none"
                autoCorrect={false}
                textContentType="password"
              />
            </View>

            {errorMessage ? (
              <Text
                style={styles.errorText}
                accessibilityLiveRegion="polite"
              >
                {errorMessage}
              </Text>
            ) : null}

            <Pressable
              style={[
                styles.loginButton,
                isSubmitting && styles.disabledButton,
              ]}
              disabled={isSubmitting}
              accessibilityLabel="Click to Log in"
              onPress={handleLogin}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text style={styles.buttonLoginText}>Log In</Text>
              )}
            </Pressable>

            <Pressable
              onPress={() => {
                // TODO: navigate to forgot-password screen
              }}
              style={styles.forgotPassButton}
              accessibilityRole="button"
            >
              <Text style={styles.forgotPassLink}>Forgot Password?</Text>
            </Pressable>
          </View>

          {/* <Text style={styles.OR}>OR</Text> */}

          {/* {/1* Apple on iOS, Google on Android (and other non-iOS targets) *1/} */}
          {/* {Platform.OS === 'ios' ? ( */}
          {/*   <Pressable */}
          {/*     style={styles.loginButtonWhite} */}
          {/*     accessibilityLabel="Click to Log in with Apple" */}
          {/*     onPress={() => {}} */}
          {/*   > */}
          {/*     <AppleLogo */}
          {/*       size={20} */}
          {/*       color="#000000" */}
          {/*     /> */}
          {/*     <Text style={styles.buttonLoginTextBlack}> */}
          {/*       Continue with Apple */}
          {/*     </Text> */}
          {/*   </Pressable> */}
          {/* ) : ( */}
          {/*   <Pressable */}
          {/*     style={styles.loginButtonWhite} */}
          {/*     accessibilityLabel="Click to Log in with Google" */}
          {/*     onPress={() => {}} */}
          {/*   > */}
          {/*     <GoogleLogo size={20} /> */}
          {/*     <Text style={styles.buttonLoginTextBlack}> */}
          {/*       Continue with Google */}
          {/*     </Text> */}
          {/*   </Pressable> */}
          {/* )} */}

          {/* {/1* Facebook under whichever provider button rendered above, same white pill style *1/} */}
          {/* <Pressable */}
          {/*   style={styles.loginButtonWhite} */}
          {/*   accessibilityLabel="Click to Log in with Facebook" */}
          {/*   onPress={() => {}} */}
          {/* > */}
          {/*   <FacebookLogo size={20} /> */}
          {/*   <Text style={styles.buttonLoginTextBlack}> */}
          {/*     Continue with Facebook */}
          {/*   </Text> */}
          {/* </Pressable> */}

          <Text style={styles.bottomText}>
            We will never post anything without your permission.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

//will put in the styles here
/** @type {Record<string, import('react-native').ViewStyle | import('react-native').TextStyle>} */
const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#eaeaea',
    // justifyContent: 'space-evenly',
    // backgroundColor: 'purple',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 28,
  },
  formSection: {
    marginTop: 8,
  },
  fieldGroup: {
    marginBottom: 24,
  },
  AboveFillText: {
    color: 'grey',
    fontWeight: '600',
    fontSize: 14,
    marginBottom: 8,
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // backgroundColor: 'blue',
    marginBottom: 42,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  headerSpacer: {
    width: 40,
  },
  chevronStyle: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  forgotPassButton: {
    alignSelf: 'center',
    marginTop: 28,
    marginBottom: 16,
    paddingVertical: 6,
  },
  forgotPassLink: {
    color: 'blue',
    //backgroundColor: 'green',
    textAlign: 'center',
    fontWeight: '500',
    fontSize: 16,
  },
  errorText: {
    color: '#ff1744',
    fontSize: 14,
    fontWeight: '700',
    marginTop: -8,
    marginBottom: 16,
  },
  OR: {
    //flex: 1,
    textAlign: 'center',
    fontWeight: '800',
    fontSize: 20,
    marginBottom: 12,
  },
  loginButton: {
    borderRadius: 200,
    backgroundColor: 'purple',
    height: 54,
    marginTop: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledButton: {
    opacity: 0.65,
  },
  loginButtonWhite: {
    borderRadius: 200,
    height: 50,
    justifyContent: 'center', //centers horizontally
    alignItems: 'center',
    backgroundColor: 'white',
    margin: 10,
    borderWidth: 1,
    borderColor: '#d4d4d4',
    flexDirection: 'row',
    gap: 10,
  },

  buttonLoginText: {
    fontWeight: '600',
    fontSize: 20,
    color: 'white',
    textAlign: 'center',
    //  textAlignVertical: 'center',
    //backgroundColor: 'blue',
  },

  buttonLoginTextBlack: {
    fontWeight: '500',
    fontSize: 20,
    color: 'black',
    textAlign: 'center',
    //backgroundColor: 'blue',
  },
  title: {
    marginTop: 1,
    //  paddingVertical: 8,
    textAlign: 'center',
    // backgroundColor: 'red',
    flex: 1,
    fontSize: 20,
    fontWeight: '700',
  },
  textInput: {
    borderRadius: 8,
    height: 54,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontWeight: '800',
    fontSize: 16,
    borderColor: 'grey',
    backgroundColor: '#ffffff',
  },
  bottomText: {
    textAlign: 'center',
    color: 'grey',
    fontSize: 12.5,
    lineHeight: 18,
    marginTop: 'auto',
    paddingTop: 32,
    paddingHorizontal: 12,
  },
});

export default LoginScreen;
