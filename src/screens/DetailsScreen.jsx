import * as React from 'react';
import { View, Text } from 'react-native';
import { Link } from '@react-navigation/native';
import { Button } from '@react-navigation/elements';

export default function DetailsScreen() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Details Screen</Text>
      <Link screen="Home">Go to Home</Link>
      <Button screen="Home">Go to Home</Button>

      <Link screen="Login">Go to Login</Link>

      <Button screen="CreateAccount">Create account</Button>

      <Link screen="CreateAccount">Go to create account</Link>
    </View>
  );
}
