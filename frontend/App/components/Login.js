import React, { useState, useRef, useEffect } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { BASE_URL } from '../config';
import { 
  View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, StatusBar, SafeAreaView, Vibration, Animated, StyleSheet, Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

const colors = {
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    900: '#0c4a6e',
  },
  accent: {
    500: '#667eea',
    600: '#5a6fd8',
    700: '#4c5bc4',
  },
  success: {
    500: '#34C759',
    600: '#2fb344',
    700: '#279933',
  },
  danger: {
    500: '#FF3B30',
    600: '#e8251a',
    700: '#d11510',
  },
  warning: {
    500: '#FF9500',
    600: '#e8870e',
    700: '#cc7a0a',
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
    800: '#1e293b',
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
  h1: {
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    fontWeight: '600',
    lineHeight: 32,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 28,
  },
  body1: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
  },
  body2: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
  },
  button: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 20,
  },
};

const shadows = {
  sm: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  lg: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 8,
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
  loginContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xxxl,
  },
  loginCard: {
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: spacing.xxxl,
    alignItems: 'center',
    ...shadows.xl,
  },
  
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.danger[500],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
    ...shadows.md,
  },
  
  emergencyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 59, 48, 0.1)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 16,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 59, 48, 0.2)',
  },
  
  emergencyBadgeText: {
    ...typography.caption,
    color: colors.danger[500],
    fontWeight: '700',
    marginLeft: spacing.sm,
    letterSpacing: 0.8,
  },
  
  loginTitle: {
    ...typography.h2,
    color: colors.neutral[900],
    textAlign: 'center',
    marginBottom: spacing.sm,
    fontWeight: '700',
  },
  
  loginSubtitle: {
    ...typography.body1,
    color: colors.neutral[600],
    textAlign: 'center',
    marginBottom: spacing.xl,
    fontWeight: '500',
    lineHeight: 24,
  },
  
  inputContainer: {
    width: '100%',
    marginBottom: spacing.lg,
  },
  
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral[50],
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderWidth: 2,
    borderColor: colors.neutral[200],
    ...shadows.sm,
  },
  
  inputWrapperFocused: {
    borderColor: colors.accent[500],
    backgroundColor: colors.white,
    ...shadows.md,
  },
  
  inputWrapperError: {
    borderColor: colors.danger[500],
    backgroundColor: 'rgba(255, 59, 48, 0.05)',
  },
  
  inputIcon: {
    marginRight: spacing.sm,
  },
  
  enhancedInput: {
    flex: 1,
    ...typography.body2,
    fontSize: 14,
    color: colors.neutral[900],
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  
  errorIcon: {
    marginRight: spacing.sm,
  },
  
  errorText: {
    ...typography.body2,
    color: colors.danger[500],
    fontWeight: '500',
  },
  
  primaryButton: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    ...shadows.md,
  },
  
  primaryButtonDisabled: {
    opacity: 0.6,
    ...shadows.sm,
  },
  
  buttonGradient: {
    paddingVertical: spacing.md + spacing.xs,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
  },
  
  buttonText: {
    ...typography.button,
    color: colors.white,
    fontWeight: '700',
  },
  
  loadingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  secondaryButton: {
    backgroundColor: colors.primary[50],
    paddingVertical: spacing.md - 2,
    paddingHorizontal: spacing.lg,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.accent[200],
    ...shadows.sm,
  },

  secondaryButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  secondaryButtonText: {
    ...typography.body1,
    fontSize: 14,
    color: colors.accent[600],
    fontWeight: '500',
    marginLeft: spacing.xs,
  },
  
  featuresContainer: {
    marginTop: spacing.xl,
    width: '100%',
  },
  
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.neutral[50],
    borderRadius: 12,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.neutral[100],
  },
  
  featureText: {
    ...typography.body2,
    color: colors.neutral[600],
    marginLeft: spacing.sm,
    fontWeight: '500',
  },
  
  footerContainer: {
    marginTop: spacing.xl,
    alignItems: 'center',
  },
  
  footerText: {
    ...typography.caption,
    color: colors.neutral[500],
    textAlign: 'center',
    lineHeight: 18,
  },
});

const Login = ({ onLogin, navigation }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [focused, setFocused] = useState(false);
  const slideAnim = useRef(new Animated.Value(50)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      })
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        })
      ])
    ).start();
  }, []);

const handleSubmit = async () => {
  if (!email) {
    setError('Email is required');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    setError('Enter a valid email address');
    return;
  }

  setLoading(true);
  setError('');
  Vibration.vibrate(50);

  try {
    const response = await fetch(`${BASE_URL}/otp/send`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(errText || 'Failed to send OTP');
    }

    const result = await response.text();
    console.log('OTP sent:', result);

    onLogin(email);

  } catch (err) {
    console.error('Error sending OTP:', err);
    setError('Connection error. Try again.');
  } finally {
    setLoading(false);
  }
};



  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={[colors.primary[100], colors.neutral[50], colors.white]}
        style={styles.gradientContainer}
      >
        <StatusBar barStyle="dark-content" backgroundColor={colors.primary[100]} />
        <ScrollView contentContainerStyle={styles.loginContainer} showsVerticalScrollIndicator={false}>
          <Animated.View 
            style={[
              styles.loginCard,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }]
              }
            ]}
          >
            {/* Emergency Badge */}
            <Animated.View 
              style={[
                styles.emergencyBadge,
                { transform: [{ scale: pulseAnim }] }
              ]}
            >
              <Ionicons name="flash" size={16} color={colors.danger[500]} />
              <Text style={styles.emergencyBadgeText}>EMERGENCY ACCESS</Text>
            </Animated.View>

            {/* Icon Container */}
            <View style={styles.iconContainer}>
              <Ionicons name="shield-checkmark" size={40} color={colors.white} />
            </View>

            <Text style={styles.loginTitle}>SARPARAKSHAK</Text>
           

            <View style={styles.inputContainer}>
              <View style={[
                styles.inputWrapper,
                focused && styles.inputWrapperFocused,
                error && styles.inputWrapperError
              ]}>
                <Ionicons 
                  name="mail" 
                  size={18} 
                  color={focused ? colors.accent[500] : colors.neutral[400]} 
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.enhancedInput}
                  placeholder="Email Address"
                  placeholderTextColor={colors.neutral[400]}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                />
              </View>
              {error ? (
                <Animated.View style={styles.errorContainer}>
                  <Ionicons name="alert-circle" size={16} color={colors.danger[500]} style={styles.errorIcon} />
                  <Text style={styles.errorText}>{error}</Text>
                </Animated.View>
              ) : null}
            </View>

            <TouchableOpacity 
              onPress={handleSubmit} 
              disabled={loading || !email} 
              style={[
                styles.primaryButton,
                (!email || loading) && styles.primaryButtonDisabled
              ]}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={loading || !email ? [colors.neutral[300], colors.neutral[400]] : [colors.accent[500], colors.accent[600]]}
                style={styles.buttonGradient}
              >
                {loading ? (
                  <View style={styles.loadingButton}>
                    <ActivityIndicator color={colors.white} size="small" />
                    <Text style={[styles.buttonText, { marginLeft: spacing.sm }]}>Sending...</Text>
                  </View>
                ) : (
                  <Text style={styles.buttonText}>Send Emergency Code</Text>
                )}
              </LinearGradient>
            </TouchableOpacity>

            {/* Register Button */}
            <TouchableOpacity 
              onPress={() => navigation.navigate('RegistrationType')}
              style={styles.secondaryButton}
              activeOpacity={0.8}
            >
              <View style={styles.secondaryButtonContent}>
                <Ionicons name="person-add" size={16} color={colors.accent[600]} />
                <Text style={styles.secondaryButtonText}>Join Network</Text>
              </View>
            </TouchableOpacity>

            {/* Footer */}
            <View style={styles.footerContainer}>
              <Text style={styles.footerText}>
                By continuing, you agree to receive emergency notifications and updates about nearby rescue services.
              </Text>
            </View>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default Login;