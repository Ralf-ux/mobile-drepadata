import { Link, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withSpring, withTiming } from 'react-native-reanimated';


const { width, height } = Dimensions.get('window');

const Landing = () => {
  const router = useRouter();
  
  // Animation values
  const logoScale = useSharedValue(0);
  const logoOpacity = useSharedValue(0);
  const titleOpacity = useSharedValue(0);
  const buttonOpacity = useSharedValue(0);
  const buttonScale = useSharedValue(0.8);
  const backgroundOpacity = useSharedValue(0);

  useEffect(() => {
    // Orchestrated animation sequence
    backgroundOpacity.value = withTiming(1, { duration: 1000 });
    
    logoOpacity.value = withDelay(300, withTiming(1, { duration: 800 }));
    logoScale.value = withDelay(300, withSpring(1, { damping: 12, stiffness: 100 }));
    
    titleOpacity.value = withDelay(800, withTiming(1, { duration: 600 }));
    
    buttonOpacity.value = withDelay(1200, withTiming(1, { duration: 600 }));
    buttonScale.value = withDelay(1200, withSpring(1, { damping: 10, stiffness: 80 }));
  }, []);

  const backgroundAnimatedStyle = useAnimatedStyle(() => ({
    opacity: backgroundOpacity.value,
  }));

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const titleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
  }));

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    opacity: buttonOpacity.value,
    transform: [{ scale: buttonScale.value }],
  }));

  const handleStartConsultation = () => {
    try {
      // Using expo-router navigation
      router.push('/(tabs)/ConsultationForm');
    } catch (error) {
      console.log('Navigation error:', error);
      // Fallback or alternative navigation logic
    }
  };

  return (
    <View style={styles.container}>
      {/* Background Pattern */}
      <Animated.View style={[styles.backgroundPattern, backgroundAnimatedStyle]}>
        <View style={styles.circle1} />
        <View style={styles.circle2} />
        <View style={styles.circle3} />
      </Animated.View>

      {/* Main Content */}
      <View style={styles.content}>
        {/* Logo Section */}
        <Animated.View style={[styles.logoSection, logoAnimatedStyle]}>
          <View style={styles.logoContainer}>
            <Image
              source={require('../assets/images/drepa-favicon.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
        </Animated.View>

        {/* Title Section */}
        <Animated.View style={[styles.titleSection, titleAnimatedStyle]}>
          <Text style={styles.appName}>DrepaData</Text>
          <Text style={styles.tagline}>Sickle Cell Care Management</Text>
        </Animated.View>

        {/* Action Section */}
        <Animated.View style={[styles.actionSection, buttonAnimatedStyle]}>
          <TouchableOpacity
            style={styles.startButton}
            onPress={handleStartConsultation}
            activeOpacity={0.8}
          >
            <View style={styles.buttonContent}>
              <Text style={styles.buttonText}>Start Consultation</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>
      </View>

      {/* Bottom Accent */}
      <View style={styles.bottomAccent}>
        <View style={styles.accentLine} />
      </View>
    </View>
  );
};

export default Landing;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    position: 'relative',
  },
  backgroundPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,
  },
  circle1: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#fef2f2',
    top: -100,
    right: -100,
    opacity: 0.6,
  },
  circle2: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#fee2e2',
    bottom: 100,
    left: -50,
    opacity: 0.4,
  },
  circle3: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#fecaca',
    top: '60%',
    right: 20,
    opacity: 0.3,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    zIndex: 1,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 60,
  },
  logoContainer: {
    width: 180,
    height: 180,
    backgroundColor: '#ffffff',
    borderRadius: 90,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#dc2626',
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 12,
    borderWidth: 3,
    borderColor: '#fef2f2',
  },
  logo: {
    width: 120,
    height: 120,
  },
  logoPlaceholder: {
    width: 120,
    height: 120,
    backgroundColor: '#dc2626',
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
  },
  titleSection: {
    alignItems: 'center',
    marginBottom: 80,
  },
  appName: {
    fontSize: 42,
    fontWeight: '800',
    color: '#dc2626',
    letterSpacing: -1,
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  actionSection: {
    width: '100%',
    alignItems: 'center',
  },
  startButton: {
    backgroundColor: '#dc2626',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 32,
    shadowColor: '#dc2626',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
    borderWidth: 1,
    borderColor: '#b91c1c',
    minWidth: 280,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    marginRight: 12,
    letterSpacing: 0.3,
    textAlign: 'center',
  },
  buttonIcon: {
    width: 28,
    height: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowIcon: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  bottomAccent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  accentLine: {
    width: 60,
    height: 4,
    backgroundColor: '#dc2626',
    borderRadius: 2,
    opacity: 0.6,
  },
});