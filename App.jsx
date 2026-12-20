import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
//this is the first screen that the app loads to
import HomeScreen from './src/screens/HomeScreen';
//second screen asking for user's name
//guessing lowering the trheshhold to get user informaiotn
import NameScreen from './src/screens/NameScreen';
//the third screen is the Goals
import GoalsScreen from './src/screens/GoalsScreen';

import DetailsScreen from './src/screens/DetailsScreen';

import LoginScreen from './src/screens/LoginScreen';
import CreateAccountScreen from './src/screens/CreateAccountScreen';

//these are the three weight screens00000000000
import GainWeightScreen from './src/screens/GainWeightScreen';
import LoseWeightScreen from './src/screens/LoseWeightScreen';
import MaintainWeightScreen from './src/screens/MaintainWeightScreen';

import AntiInflammatoryEatingScreen from './src/screens/AntiInflammatoryEatingScreen';
import GainMuscleScreen from './src/screens/GainMuscleScreen';
import GoalsRealTalkScreen from './src/screens/GoalsRealTalkScreen';
import ModifyDietScreen from './src/screens/ModifyDietScreen';
import PlanMealsScreen from './src/screens/PlanMealsScreen';
import TrackVitaminIntakeScreen from './src/screens/TrackVitaminIntakeScreen';

const Stack = createNativeStackNavigator();

function RootStack() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: { backgroundColor: 'tomato' },
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'HomeScreen' }}
      />
      <Stack.Screen
        name="Name"
        component={NameScreen}
        options={{ title: 'Name' }}
      />

      <Stack.Screen
        name="Goals"
        component={GoalsScreen}
        options={{ title: 'Goals' }}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{ title: 'Details' }}
      />
      <Stack.Screen
        name="CreateAccount"
        component={CreateAccountScreen}
        options={{ title: 'Create Account' }}
      />

      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ title: 'Login Screen' }}
      />

      <Stack.Screen
        name="GainWeight"
        component={GainWeightScreen}
        options={{ title: 'GainWeight Screen' }}
      />

      <Stack.Screen
        name="LoseWeight"
        component={LoseWeightScreen}
        options={{ title: 'LoseWeight Screen' }}
      />

      <Stack.Screen
        name="MaintainWeight"
        component={MaintainWeightScreen}
        options={{ title: 'MaintianWeight Screen' }}
      />

      <Stack.Screen
        name="AntiInflammatoryEating"
        component={AntiInflammatoryEatingScreen}
        options={{ title: 'AntiInflammatoryEating Screen' }}
      />

      <Stack.Screen
        name="GainMuscle"
        component={GainMuscleScreen}
        options={{ title: 'GainMuscle Screen' }}
      />

      <Stack.Screen
        name="GoalsRealTalk"
        component={GoalsRealTalkScreen}
        options={{ title: 'GoalsRealTalk Screen' }}
      />

      <Stack.Screen
        name="ModifyDiet"
        component={ModifyDietScreen}
        options={{ title: 'ModifyDiet Screen' }}
      />

      <Stack.Screen
        name="PlanMeals"
        component={PlanMealsScreen}
        options={{ title: 'PlanMeals Screen' }}
      />

      <Stack.Screen
        name="TrackVitaminIntake"
        component={TrackVitaminIntakeScreen}
        options={{ title: 'TrackVitaminIntake Screen' }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <RootStack />
    </NavigationContainer>
  );
}
