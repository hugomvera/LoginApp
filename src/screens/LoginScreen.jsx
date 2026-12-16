//self explanatory just Text and View
//Text is for text
//Viw is technically like a screen or a window
//StyleSheet if for styling
//TextInput is for the textinput box
//prettier-ignore
import
{ Text,
 Pressable,
  View, 
  StyleSheet, 
  TextInput, 
  Button}
from 'react-native';
//icons from feather

//import useState is for the hook
//it will create a const with array in that array
//there will be const and a set fucntion
//when the const changes the set fucntion changes
import { useState } from 'react';
//this is for the icons

//SafeAreaProvider and safearewview makes it so it
//it stays in a safe area of the phone
//prettier-ignore
import { 
  SafeAreaProvider
  , SafeAreaView 
} from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';

//this is for the google logo
import { GoogleLogo } from './GoogleLogo';

//this is for the apple logo import fucntion
import { AppleLogo } from './AppleLogo';

//this is for the get calls fetch in javascript
import { getData, getUser } from './GetData';

//this is the default function
//it is a lambda function

const LoginScreen = () => {
  //this will be for the email
  const [emailText, onChangeText] = useState('Email');
  //this will be for the password
  const [pass, onPassChange] = useState('Type in Password');

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {/*this is just the text that says hello to test*/}

        {/*TODO cheveron and the text need to be in one line aka one row*/}

        {/* TODO this is just the text that says hello to test*/}

        <View style={styles.rowContainer}>
          <ChevronLeft style={styles.chevronStyle} />

          <Text style={styles.title}> Log In</Text>
        </View>

        <Text style={styles.AboveFillText}> Email Address</Text>
        <TextInput
          style={styles.textInput}
          onChangeText={onChangeText}
          value={emailText}
          height={45}
        />

        <Text style={styles.AboveFillText}> Password</Text>
        <TextInput
          secureTextEntry={true}
          style={styles.textInput}
          onChangeText={onPassChange}
          value={pass}
          height={45}
        />

        <Pressable
          style={styles.loginButton}
          accessibilityLabel="Click to Log in"
          onPress={() => {
            const g = getData();
            console.log(g);
            const g1 = getUser(emailText, pass);
            console.log(g1);
          }}
        >
          <Text style={styles.buttonLoginText}> Log In</Text>
        </Pressable>

        <Text style={styles.forgotPassLink}> Forgot Password?</Text>

        <Text style={styles.OR}>OR</Text>

        <Pressable
          style={styles.loginButtonWhite}
          accessibilityLabel="Click to Log in with Google"
          onPress={() => {}}
        >
          <GoogleLogo size={20} />
          <Text style={styles.buttonLoginTextBlack}> Continue with Google</Text>
        </Pressable>

        <Pressable
          style={styles.loginButtonWhite}
          accessibilityLabel="Click to Log in with Apple"
          onPress={() => {}}
        >
          <AppleLogo
            size={20}
            color="#000000"
          />
          <Text style={styles.buttonLoginTextBlack}> Continue with Apple</Text>
        </Pressable>

        <Text style={styles.bottomText}>
          {' '}
          We will never post anything without your permission.
        </Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

//will put in the styles here
/** @type {Record<string, import('react-native').ViewStyle | import('react-native').TextStyle>} */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 1,
    backgroundcolor: '#eaeaea',
    // justifyContent: 'space-evenly',
    // backgroundColor: 'purple',
    margin: 5,
  },
  AboveFillText: {
    color: 'grey',
    fontWeight: 600,
  },
  rowContainer: {
    flexDirection: 'row',
    // backgroundColor: 'blue',
  },

  chevronStyle: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  forgotPassLink: {
    color: 'blue',
    //backgroundColor: 'green',
    textAlign: 'center',
    paddingTop: 50,
    paddingBottom: '50',
    fontWeight: 500,
    fontSize: 16,
  },
  OR: {
    //flex: 1,
    textAlign: 'center',
    fontWeight: 800,
    fontSize: 20,
  },
  loginButton: {
    borderRadius: 200,
    backgroundColor: 'purple',
    height: 50,
    justifyContent: 'center',
  },
  loginButtonWhite: {
    borderRadius: 200,
    height: 50,
    justifyContent: 'center', //centers horizontally
    alignItems: 'center',
    backgroundColor: 'white',
    margin: 10,
    boxShadow: '10px 5px 5px purple',
    flexDirection: 'row',
    verticalAlign: 'bottom',
  },

  buttonLoginText: {
    fontWeight: 600,
    fontSize: 20,
    color: 'white',
    textAlign: 'center',
    verticalAlign: 'center',
    //  textAlignVertical: 'center',
    //backgroundColor: 'blue',
  },

  buttonLoginTextBlack: {
    fontWeight: 350,
    fontSize: 20,
    color: 'black',
    textAlign: 'center',
    verticalAlign: 'center',
    textAlignVertical: 'center',
    //backgroundColor: 'blue',
    justifyContent: 'center',
  },
  title: {
    marginTop: 1,
    //  paddingVertical: 8,
    textAlign: 'center',
    // backgroundColor: 'red',
    flex: 1,
    fontSize: 18,
    paddingBottom: 80,
  },
  textInput: {
    borderRadius: 5,
    height: 50,
    margin: 5,
    borderWidth: 1,
    padding: 10,
    fontWeight: 800,
    borderColor: 'grey',
    marginBottom: 20,
  },
  bottomText: {
    textAlign: 'center',
    color: 'grey',
    fontSize: 12,
  },
});

export default LoginScreen;
