import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  Pressable,
  StatusBar,
} from 'react-native';

import styles from './GoalsScreen.styles';

const GOALS = [
  { label: 'Lose weight', type: 'weight' },
  { label: 'Maintain weight', type: 'weight' },
  { label: 'Gain weight', type: 'weight' },
  { label: 'Gain muscle' },
  { label: 'Modify my diet' },
  { label: 'Plan meals' },
  {
    label: 'Anti-inflammatory eating',
    description: 'Explore food choices for gut and skin health (IBS, eczema).',
  },
  { label: 'Track vitamin intake' },
];

const WEIGHT_GOALS = ['Lose weight', 'Maintain weight', 'Gain weight'];

const GOAL_ROUTE_MAP = {
  'Lose weight': 'LoseWeight',
  'Maintain weight': 'MaintainWeight',
  'Gain weight': 'GainWeight',
  'Gain muscle': 'GainMuscle',
  'Modify my diet': 'ModifyDiet',
  'Plan meals': 'PlanMeals',
  'Anti-inflammatory eating': 'AntiInflammatoryEating',
  'Track vitamin intake': 'TrackVitaminIntake',
};

const PURPLE = '#6D28D9';

export default function GoalsScreen({ navigation, route }) {
  console.log('Printing the navigatio object');
  console.log(navigation);

  console.log('printnig the route');
  console.log(route);

  const { userFirstName } = route.params || {};

  const [selectedGoals, setSelectedGoals] = useState([]);

  const selectedWeightGoal = selectedGoals.find(goal =>
    WEIGHT_GOALS.includes(goal),
  );

  // Handle goal selection
  const toggleGoal = goal => {
    setSelectedGoals(current => {
      // Deselect selected goal
      if (current.includes(goal)) {
        return current.filter(item => item !== goal);
      }

      // Weight goals are mutually exclusive
      if (WEIGHT_GOALS.includes(goal)) {
        const otherGoals = current.filter(item => !WEIGHT_GOALS.includes(item));

        // Only block if we already have 3 non-weight goals
        if (otherGoals.length >= 3) {
          return current;
        }

        return [...otherGoals, goal];
      }

      // Other goals can be selected independently
      if (current.length >= 3) {
        return current;
      }

      return [...current, goal];
    });
  };

  const onBack = () => {
    navigation.goBack();
  };

  const onNext = () => {
    const goalQueue = selectedGoals
      .map(goal => GOAL_ROUTE_MAP[goal])
      .filter(Boolean);

    if (goalQueue.length === 0) {
      return;
    }

    const firstRoute = goalQueue[0];

    navigation.navigate(firstRoute, {
      userFirstName,
      selectedGoals,
      goalQueue,
      goalIndex: 0,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />

      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Goals</Text>

          <View style={styles.progressTrack}>
            <View style={[styles.progressSegment, styles.progressComplete]} />
            <View style={[styles.progressSegment, styles.progressCurrent]} />
            <View style={styles.progressSegment} />
            <View style={styles.progressSegment} />
            <View style={styles.progressSegmentSmall} />
          </View>
        </View>

        {/* Main Content */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.heading}>
            Hey there, {userFirstName || 'there'}! 👋 Let’s start with your
            goals.
          </Text>

          <View style={styles.instructionRow}>
            <Text style={styles.instruction}>
              Select up to three that are most important to you.
            </Text>

            <Text style={styles.selectionCount}>{selectedGoals.length}/3</Text>
          </View>

          {/* Goal Selection */}
          <View style={styles.goalList}>
            {GOALS.map(goal => {
              const isSelected = selectedGoals.includes(goal.label);
              const isWeightGoal = WEIGHT_GOALS.includes(goal.label);

              // Visually grey out the other weight goals when one is selected
              const isWeightDisabled =
                isWeightGoal &&
                selectedWeightGoal !== undefined &&
                selectedWeightGoal !== goal.label;

              // Enforce maximum of three goals (only for non-selected items)
              const isMaxReached = !isSelected && selectedGoals.length >= 3;

              // Only fully disable (block press) when max is reached.
              // Weight goals that are greyed out stay clickable so the user can switch.
              const isPressBlocked = isMaxReached;

              return (
                <Pressable
                  key={goal.label}
                  onPress={() => {
                    if (!isPressBlocked) {
                      toggleGoal(goal.label);
                    }
                  }}
                  accessibilityRole={isWeightGoal ? 'radio' : 'checkbox'}
                  accessibilityState={{
                    checked: isSelected,
                    disabled: isPressBlocked,
                  }}
                  style={({ pressed }) => [
                    styles.goalCard,
                    isSelected && styles.goalCardSelected,
                    isWeightDisabled && styles.goalCardDisabled,
                    isMaxReached && styles.goalCardDisabled,
                    pressed && !isPressBlocked && styles.goalCardPressed,
                  ]}
                >
                  <View style={styles.goalTextContainer}>
                    <Text
                      style={[
                        styles.goalText,
                        isSelected && styles.goalTextSelected,
                        (isWeightDisabled || isMaxReached) &&
                          styles.goalTextDisabled,
                      ]}
                    >
                      {goal.label}
                    </Text>

                    {goal.description ? (
                      <Text style={styles.goalDescription}>
                        {goal.description}
                      </Text>
                    ) : null}
                  </View>

                  {/* Radio buttons for weight goals */}
                  {isWeightGoal ? (
                    <View
                      style={[
                        styles.radioButton,
                        isSelected && styles.radioButtonSelected,
                        isWeightDisabled && styles.radioButtonDisabled,
                      ]}
                    >
                      {isSelected && <View style={styles.radioButtonInner} />}
                    </View>
                  ) : (
                    /* Checkboxes for other goals */
                    <View
                      style={[
                        styles.checkbox,
                        isSelected && styles.checkboxSelected,
                      ]}
                    >
                      {isSelected && <Text style={styles.checkmark}>✓</Text>}
                    </View>
                  )}
                </Pressable>
              );
            })}
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <Pressable
            onPress={onBack}
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.buttonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Text style={styles.backArrow}>‹</Text>
          </Pressable>

          <Pressable
            onPress={onNext}
            style={({ pressed }) => [
              styles.nextButton,
              pressed && styles.buttonPressed,
            ]}
            accessibilityRole="button"
          >
            <Text style={styles.nextButtonText}>Next</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
