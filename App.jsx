import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Entry & onboarding screens
import HomeScreen from './src/screens/HomeScreen';
import NameScreen from './src/screens/NameScreen';
import GoalsScreen from './src/screens/GoalsScreen';
import AboutYouScreen from './src/screens/AboutYouScreen';
import DetailsScreen from './src/screens/DetailsScreen';
import CreateAccountScreen from './src/screens/CreateAccountScreen';
import AccountCreatedScreen from './src/screens/AccountCreatedScreen';
import LoginScreen from './src/screens/LoginScreen';

// Weight goal screens
import GainWeightScreen from './src/screens/GainWeightScreen';
import LoseWeightScreen from './src/screens/LoseWeightScreen';
import MaintainWeightScreen from './src/screens/MaintainWeightScreen';

// Other goal & check-in screens
import AntiInflammatoryEatingScreen from './src/screens/AntiInflammatoryEatingScreen';
import GainMuscleScreen from './src/screens/GainMuscleScreen';
import GoalsRealTalkScreen from './src/screens/GoalsRealTalkScreen';
import ModifyDietScreen from './src/screens/ModifyDietScreen';
import PlanMealsScreen from './src/screens/PlanMealsScreen';
import TrackVitaminIntakeScreen from './src/screens/TrackVitaminIntakeScreen';

import GoalWeightScreen from './src/screens/GoalWeightScreen';
import LoadingScreen from './src/screens/LoadingScreen';
const Stack = createNativeStackNavigator();

function RootStack() {
  return (
    <Stack.Navigator
      initialRouteName="Loading"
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
        name="Loading"
        component={LoadingScreen}
        options={{ title: 'LoadingScreen' }}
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
        name="AboutYou"
        component={AboutYouScreen}
        options={{ title: 'About You' }}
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
        name="AccountCreated"
        component={AccountCreatedScreen}
        options={{ title: 'Account Created' }}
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
        options={{ title: 'MaintainWeight Screen' }}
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
      <Stack.Screen
        name="GoalWeightScreen"
        component={GoalWeightScreen}
        options={{ title: 'Goal Weight  Screen' }}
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
