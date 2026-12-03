//self explanatory just Text and View
//Text is for text
//Viw is technically like a screen or a window
//StyleSheet if for styling
//TextInput is for the textinput box
//prettier-ignore
import
{ Text,
  View, 
  StyleSheet, 
  TextInput, 
  Button}
from 'react-native';

//import useState is for the hook
//it will create a const with array in that array
//there will be const and a set fucntion
//when the const changes the set fucntion changes
import { useState } from 'react';

//SafeAreaProvider and safearewview makes it so it
//it stays in a safe area of the phone
//prettier-ignore
import { 
  SafeAreaProvider
  , SafeAreaView 
} from 'react-native-safe-area-context';
import { Background } from '@react-navigation/elements';

//this is the default function
//it is a lambda function
const HelloWorldApp = () => {
  //this will be for the email
  const [text, onChangeText] = useState('Email');
  //this will be for the password
  const [pass, onPassChange] = useState('Type in Password');

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {/*this is just the text that says hello to test*/}
        <Text style={styles.title}> Log In</Text>

        <Text> Email Address</Text>
        <TextInput
          style={styles.input}
          onChangeText={onChangeText}
          value={text}
        />

        <Text> Password</Text>
        <TextInput
          secureTextEntry={true}
          style={styles.input}
          onChangeText={onPassChange}
          value={pass}
        />

        <Button
          onPress={() => {}}
          style={styles.loginButton}
          title="Log In"
          color="e018d3"
          accessibilityLabel="Click to Log in"
        />

        <Text> Forgot Password?</Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

//will put in the styles here

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 1,
    backgroundcolor: '#eaeaea',
  },
  loginButton: {
    borderRadius: 200,
    backgroundColor: 'purple',
  },
  title: {
    marginTop: 1,
    paddingVertical: 8,
    textAlign: 'center',
  },
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    fontWeight: 800,
  },
});

export default HelloWorldApp;
