import React, { useRef, useEffect } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, 
  Animated, StyleSheet
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Design System Colors
const colors = {
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    500: '#0ea5e9',
    600: '#0284c7',
  },
  accent: {
    500: '#667eea',
    600: '#5a6fd8',
  },
  success: {
    500: '#34C759',
    600: '#2fb344',
  },
  neutral: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    900: '#0f172a',
  },
  white: '#ffffff',
  black: '#000000',
};

const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
  xxxl: 48,
};

const typography = {
  h2: { fontSize: 24, fontWeight: '600', lineHeight: 32 },
  h3: { fontSize: 20, fontWeight: '600', lineHeight: 28 },
  body1: { fontSize: 16, fontWeight: '400', lineHeight: 24 },
  body2: { fontSize: 14, fontWeight: '400', lineHeight: 20 },
  caption: { fontSize: 12, fontWeight: '400', lineHeight: 16 },
};

const shadows = {
  md: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  xl: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.2,
    shadowRadius: 25,
    elevation: 12,
  },
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.primary[100],
  },
  gradientContainer: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xxxl,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: spacing.xxxl,
    ...shadows.xl,
  },
  title: {
    ...typography.h2,
    color: colors.neutral[900],
    textAlign: 'center',
    marginBottom: spacing.sm,
    fontWeight: '700',
  },
  subtitle: {
    ...typography.body2,
    color: colors.neutral[600],
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  optionCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: spacing.xl,
    marginBottom: spacing.md,
    borderWidth: 2,
    borderColor: colors.neutral[200],
    ...shadows.md,
  },
  optionCardHospital: {
    borderColor: colors.success[500],
  },
  optionCardRescuer: {
    borderColor: colors.accent[500],
  },
  optionIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  hospitalIconBg: {
    backgroundColor: 'rgba(52, 199, 89, 0.1)',
  },
  rescuerIconBg: {
    backgroundColor: 'rgba(102, 126, 234, 0.1)',
  },
  optionTitle: {
    ...typography.h3,
    color: colors.neutral[900],
    textAlign: 'center',
    marginBottom: spacing.sm,
    fontWeight: '700',
  },
  optionDescription: {
    ...typography.body2,
    color: colors.neutral[600],
    textAlign: 'center',
    lineHeight: 20,
  },
  backButton: {
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  backButtonText: {
    ...typography.body2,
    color: colors.neutral[600],
    fontWeight: '500',
  },
});

const RegistrationType = ({ navigation }) => {
  const slideAnim = useRef(new Animated.Value(50)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim1 = useRef(new Animated.Value(0.9)).current;
  const scaleAnim2 = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.delay(200),
        Animated.spring(scaleAnim1, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
      ]),
      Animated.sequence([
        Animated.delay(300),
        Animated.spring(scaleAnim2, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={[colors.primary[100], colors.neutral[50], colors.white]}
        style={styles.gradientContainer}
      >
        <StatusBar barStyle="dark-content" backgroundColor={colors.primary[100]} />
        <ScrollView 
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View
            style={[
              styles.card,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }]
              }
            ]}
          >
            <Text style={styles.title}>Register As</Text>
            <Text style={styles.subtitle}>
              Choose your registration type to join our emergency response network
            </Text>

            {/* Hospital Option */}
            <Animated.View style={{ transform: [{ scale: scaleAnim1 }] }}>
              <TouchableOpacity
                style={[styles.optionCard, styles.optionCardHospital]}
                onPress={() => navigation.navigate('HospitalRegistration')}
                activeOpacity={0.7}
              >
                <View style={[styles.optionIconContainer, styles.hospitalIconBg]}>
                  <Ionicons name="medical" size={32} color={colors.success[500]} />
                </View>
                <Text style={styles.optionTitle}>Hospital</Text>
                <Text style={styles.optionDescription}>
                  Register your hospital to provide emergency snake bite treatment and anti-venom services
                </Text>
              </TouchableOpacity>
            </Animated.View>

            {/* Rescuer Option */}
            <Animated.View style={{ transform: [{ scale: scaleAnim2 }] }}>
              <TouchableOpacity
                style={[styles.optionCard, styles.optionCardRescuer]}
                onPress={() => navigation.navigate('RescuerRegistration')}
                activeOpacity={0.7}
              >
                <View style={[styles.optionIconContainer, styles.rescuerIconBg]}>
                  <Ionicons name="hand-left" size={32} color={colors.accent[500]} />
                </View>
                <Text style={styles.optionTitle}>Snake Rescuer</Text>
                <Text style={styles.optionDescription}>
                  Register as a snake rescuer to respond to emergencies and help safely remove snakes
                </Text>
              </TouchableOpacity>
            </Animated.View>

            {/* Back Button */}
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.backButtonText}>← Back to Login</Text>
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default RegistrationType;