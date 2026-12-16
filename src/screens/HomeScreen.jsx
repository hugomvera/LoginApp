import * as React from 'react';
import { View, Text } from 'react-native';
import { Link } from '@react-navigation/native';
import { Button } from '@react-navigation/elements';

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Home Screen</Text>
      <Link screen="Details">Go to Details</Link>
      <Button screen="Details">Go to Details</Button>
    </View>
  );
}
