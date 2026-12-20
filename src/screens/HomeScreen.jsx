import * as React from 'react';

import {
  Dimensions,
  FlatList,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from '@react-navigation/native';
import { Button } from '@react-navigation/elements';
import { navigationActions } from '../navigation/navigationActions';
import { useNavigation, NavigationContainer } from '@react-navigation/native';
const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Card width leaves room on the right so the next slide peeks in like the screenshot
const CARD_HORIZONTAL_MARGIN = 16;
const CARD_WIDTH = SCREEN_WIDTH - 64;
const SNAP_INTERVAL = CARD_WIDTH + CARD_HORIZONTAL_MARGIN;

const SLIDES = [
  {
    id: '1',
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    title: "Ready for some wins?\nStart tracking, it's easy!",
  },
  {
    id: '2',
    image:
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80',
    title: 'Discover the nutrition\nin the food you love!',
  },
  {
    id: '3',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    title: 'Hit your daily goals\nwith simple meal logging!',
  },
];

export default function HomeScreen({ navigation }) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const flatListRef = React.useRef(null);

  const handleSignUp = () => {
    navigation.navigate('Name');
  };

  const handleLogIn = () => {
    navigation.navigate('Login');
  };

  const onViewableItemsChanged = React.useRef(({ viewableItems }) => {
    if (viewableItems.length > 0 && viewableItems[0].index !== null) {
      setActiveIndex(viewableItems[0].index);
    }
  }).current;

  const viewabilityConfig = React.useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const renderSlide = ({ item }) => (
    <View style={styles.slide}>
      <Image
        source={{ uri: item.image }}
        style={styles.cardImage}
        resizeMode="cover"
      />
      <Text style={styles.slideTitle}>{item.title}</Text>
    </View>
  );

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'bottom', 'left', 'right']}
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />

      {/* <Text>Home Screen</Text> */}
      {/* <Link screen="Details">Go to Details</Link> */}
      {/* <Button screen="Details">Go to Details</Button> */}

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Welcome to</Text>
        <Text style={styles.brandText}>vielty</Text>
      </View>

      {/* Swipeable Food Carousel */}
      <View style={styles.carouselWrapper}>
        <FlatList
          ref={flatListRef}
          data={SLIDES}
          keyExtractor={item => item.id}
          renderItem={renderSlide}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={SNAP_INTERVAL}
          snapToAlignment="start"
          decelerationRate="fast"
          contentContainerStyle={styles.listContent}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
        />

        {/* Pagination Dots */}
        <View style={styles.pagination}>
          {SLIDES.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === activeIndex ? styles.activeDot : styles.inactiveDot,
              ]}
            />
          ))}
        </View>
      </View>

      {/* Bottom Actions */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.signUpButton}
          onPress={handleSignUp}
          activeOpacity={0.85}
        >
          <Text style={styles.signUpText}>Sign Up For Free</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.logInButton}
          onPress={handleLogIn}
          activeOpacity={0.7}
        >
          <Text style={styles.logInText}>Log In</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>Version 1.0.0</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginTop: 28,
    marginBottom: 16,
  },
  welcomeText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 14,
  },
  brandText: {
    fontSize: 36,
    fontWeight: '800',
    color: '#4C1D95',
    letterSpacing: -0.5,
  },
  carouselWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  listContent: {
    paddingLeft: 16,
    paddingRight: 16,
  },
  slide: {
    width: CARD_WIDTH,
    marginRight: CARD_HORIZONTAL_MARGIN,
    alignItems: 'center',
  },
  cardImage: {
    width: '100%',
    height: 360,
    borderRadius: 18,
    backgroundColor: '#F3F4F6',
  },
  slideTitle: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    lineHeight: 28,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    gap: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  activeDot: {
    backgroundColor: '#4C1D95',
  },
  inactiveDot: {
    backgroundColor: '#EDE9FE',
  },
  footer: {
    paddingHorizontal: 16,
    paddingBottom: 14,
    paddingTop: 12,
  },
  signUpButton: {
    backgroundColor: '#4C1D95',
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4C1D95',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  signUpText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  logInButton: {
    marginTop: 16,
    marginBottom: 20,
    alignItems: 'center',
    paddingVertical: 8,
  },
  logInText: {
    color: '#4C1D95',
    fontSize: 16,
    fontWeight: '700',
  },
  versionText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#374151',
  },
});
