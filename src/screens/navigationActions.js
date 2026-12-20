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
};
