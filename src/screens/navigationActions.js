export const navigationActions = {
  goBack(navigation, fallbackRoute = 'Home') {
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
      return;
    }

    if (fallbackRoute) {
      navigation?.navigate?.(fallbackRoute);
    }
  },

  goToNextGoalScreen(
    navigation,
    route,
    extraParams = {},
    fallbackRoute = 'Details',
  ) {
    const {
      goalQueue = [],
      goalIndex = 0,
      userFirstName,
      selectedGoals,
    } = route?.params || {};

    const nextIndex = goalIndex + 1;

    if (nextIndex < goalQueue.length) {
      navigation?.navigate?.(goalQueue[nextIndex], {
        userFirstName,
        selectedGoals,
        goalQueue,
        goalIndex: nextIndex,
        ...extraParams,
      });
      return;
    }

    if (fallbackRoute) {
      navigation?.navigate?.(fallbackRoute, {
        userFirstName,
        selectedGoals,
        ...extraParams,
      });
    }
  },
};
