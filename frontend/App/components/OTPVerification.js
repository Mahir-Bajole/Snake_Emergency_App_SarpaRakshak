import React, { useState, useRef, useEffect } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, StatusBar, SafeAreaView, Vibration, Animated, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BASE_URL } from '../config';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');

const isSmallDevice = width < 350;
const isMediumDevice = width >= 350 && width < 400;
const isLargeDevice = width >= 400;

const getResponsiveValue = (small, medium, large) => {
  if (isSmallDevice) return small;
  if (isMediumDevice) return medium;
  return large;
};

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
  xs: getResponsiveValue(3, 4, 4),
  sm: getResponsiveValue(6, 8, 8),
  md: getResponsiveValue(12, 16, 16),
  lg: getResponsiveValue(18, 24, 24),
  xl: getResponsiveValue(24, 32, 32),
  xxl: getResponsiveValue(30, 40, 40),
  xxxl: getResponsiveValue(36, 48, 48),
};

const typography = {
  h1: {
    fontSize: getResponsiveValue(26, 30, 32),
    fontWeight: '700',
    lineHeight: getResponsiveValue(32, 36, 40),
  },
  h2: {
    fontSize: getResponsiveValue(20, 22, 24),
    fontWeight: '600',
    lineHeight: getResponsiveValue(26, 28, 32),
  },
  h3: {
    fontSize: getResponsiveValue(18, 19, 20),
    fontWeight: '600',
    lineHeight: getResponsiveValue(24, 26, 28),
  },
  body1: {
    fontSize: getResponsiveValue(14, 15, 16),
    fontWeight: '400',
    lineHeight: getResponsiveValue(20, 22, 24),
  },
  body2: {
    fontSize: getResponsiveValue(12, 13, 14),
    fontWeight: '400',
    lineHeight: getResponsiveValue(16, 18, 20),
  },
  caption: {
    fontSize: getResponsiveValue(10, 11, 12),
    fontWeight: '400',
    lineHeight: getResponsiveValue(14, 15, 16),
  },
  button: {
    fontSize: getResponsiveValue(14, 15, 16),
    fontWeight: '600',
    lineHeight: getResponsiveValue(18, 19, 20),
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
  otpContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: getResponsiveValue(16, 20, 24),
    paddingVertical: getResponsiveValue(20, 30, 48),
    minHeight: height * 0.8,
  },
  otpCard: {
    backgroundColor: colors.white,
    borderRadius: getResponsiveValue(16, 20, 24),
    padding: getResponsiveValue(20, 30, 48),
    alignItems: 'center',
    width: '100%',
    maxWidth: getResponsiveValue(320, 380, 400),
    alignSelf: 'center',
    ...shadows.xl,
  },
  
  iconContainer: {
    width: getResponsiveValue(60, 70, 80),
    height: getResponsiveValue(60, 70, 80),
    borderRadius: getResponsiveValue(30, 35, 40),
    backgroundColor: colors.success[500],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
    ...shadows.md,
  },
  
  backButton: {
    position: 'absolute',
    top: getResponsiveValue(40, 50, 60),
    left: spacing.lg,
    width: getResponsiveValue(40, 42, 44),
    height: getResponsiveValue(40, 42, 44),
    borderRadius: getResponsiveValue(20, 21, 22),
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.md,
    zIndex: 10,
  },
  
  otpTitle: {
    ...typography.h2,
    color: colors.neutral[900],
    textAlign: 'center',
    marginBottom: spacing.sm,
    fontWeight: '700',
  },
  
  otpSubtitle: {
    ...typography.body1,
    color: colors.neutral[600],
    textAlign: 'center',
    marginBottom: getResponsiveValue(24, 28, 32),
    fontWeight: '500',
    lineHeight: getResponsiveValue(20, 22, 24),
    paddingHorizontal: getResponsiveValue(0, 8, 16),
  },
  
  emailHighlight: {
    color: colors.accent[600],
    fontWeight: '600',
  },
  
  otpInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: spacing.lg,
    paddingHorizontal: getResponsiveValue(0, 4, 8),
  },
  
  otpDigitInput: {
    width: getResponsiveValue(40, 44, 48),
    height: getResponsiveValue(48, 52, 56),
    borderRadius: getResponsiveValue(10, 12, 14),
    backgroundColor: colors.neutral[50],
    borderWidth: 2,
    borderColor: colors.neutral[200],
    textAlign: 'center',
    fontSize: getResponsiveValue(18, 19, 20),
    fontWeight: '600',
    color: colors.neutral[900],
    ...shadows.sm,
  },
  
  otpDigitInputFilled: {
    borderColor: colors.accent[500],
    backgroundColor: colors.white,
    ...shadows.md,
  },
  
  otpDigitInputError: {
    borderColor: colors.danger[500],
    backgroundColor: 'rgba(255, 59, 48, 0.05)',
  },
  
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
    paddingHorizontal: getResponsiveValue(8, 10, 12),
    backgroundColor: 'rgba(255, 59, 48, 0.1)',
    paddingVertical: getResponsiveValue(8, 10, 12),
    borderRadius: getResponsiveValue(8, 10, 12),
    borderWidth: 1,
    borderColor: 'rgba(255, 59, 48, 0.2)',
    width: '100%',
  },
  
  errorIcon: {
    marginRight: spacing.sm,
  },
  
  errorText: {
    ...typography.body2,
    color: colors.danger[500],
    fontWeight: '500',
    flex: 1,
  },
  
  
  primaryButton: {
    width: '100%',
    borderRadius: getResponsiveValue(12, 14, 16),
    overflow: 'hidden',
    ...shadows.md,
    marginBottom: spacing.lg,
  },
  
  primaryButtonDisabled: {
    opacity: 0.6,
    ...shadows.sm,
  },
  
  buttonGradient: {
    paddingVertical: getResponsiveValue(14, 16, 20),
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: getResponsiveValue(48, 52, 56),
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
  
  resendContainer: {
    alignItems: 'center',
    marginTop: spacing.md,
  },
  
  resendButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.neutral[100],
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  
  resendText: {
    ...typography.body2,
    color: colors.accent[600],
    fontWeight: '600',
    marginLeft: spacing.xs,
  },
  
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.neutral[50],
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  
  timerText: {
    ...typography.body2,
    color: colors.neutral[600],
    fontWeight: '500',
  },
  
  timerHighlight: {
    color: colors.accent[600],
    fontWeight: '700',
  },
  
  securityContainer: {
    marginTop: spacing.xl,
    width: '100%',
  },
  
  securityItem: {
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
  
  securityText: {
    ...typography.body2,
    color: colors.neutral[600],
    marginLeft: spacing.sm,
    fontWeight: '500',
    flex: 1,
  },
  
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: getResponsiveValue(16, 20, 24),
  },
  
  progressDot: {
    width: getResponsiveValue(6, 7, 8),
    height: getResponsiveValue(6, 7, 8),
    borderRadius: getResponsiveValue(3, 3.5, 4),
    backgroundColor: colors.neutral[300],
    marginHorizontal: spacing.xs,
  },
  
  progressDotActive: {
    backgroundColor: colors.accent[500],
  },
});

const OTPVerification = ({ email, onVerify }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [timeLeft, setTimeLeft] = useState(60);
  const inputRefs = useRef([]);
  const slideAnim = useRef(new Animated.Value(50)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      })
    ]).start();
  }, []);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  const shakeAnimation = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };

  const handleOTPChange = (value, index) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };
const handleSubmit = async () => {
  const otpString = otp.join('');
  if (otpString.length !== 6) {
    setError('Please enter the complete 6-digit code');
    shakeAnimation();
    return;
  }

  setLoading(true);
  setError('');
  Vibration.vibrate(50);




  try {
    const response = await fetch(`${BASE_URL}/otp/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp: otpString }),
    });

    if (!response.ok) {
      const txt = await response.text();
      throw new Error(txt || 'Verification failed');
    }

    console.log('OTP verify result', result);
    if (result && result.token) {
      await AsyncStorage.setItem('authToken', result.token);
      if (result.refreshToken) await AsyncStorage.setItem('refreshToken', result.refreshToken);
      if (onVerify) onVerify();
    } else {
      setError('Invalid verification response');
    }
  } catch (err) {
    setError('Connection error. Please check your internet and try again.');
  } finally {
    setLoading(false);
  }
};


  const resendOTP = async () => {
    setTimeLeft(60); 
    setError('');
    Vibration.vibrate(50);
    try {
      await fetch(`${BASE_URL}/otp/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
    } catch {
      setError('Failed to resend code. Please try again.');
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={[colors.primary[100], colors.neutral[50], colors.white]}
        style={styles.gradientContainer}
      >
        <StatusBar barStyle="dark-content" backgroundColor={colors.primary[100]} />
        
        <ScrollView contentContainerStyle={styles.otpContainer} showsVerticalScrollIndicator={false}>
          <Animated.View 
            style={[
              styles.otpCard,
              { 
                opacity: fadeAnim,
                transform: [
                  { translateY: slideAnim },
                  { translateX: shakeAnim }
                ]
              }
            ]}
          >
            {/* Progress Dots */}
            <View style={styles.progressContainer}>
              <View style={[styles.progressDot, styles.progressDotActive]} />
              <View style={[styles.progressDot, styles.progressDotActive]} />
              <View style={styles.progressDot} />
            </View>

            {/* Icon Container */}
            <View style={styles.iconContainer}>
              <Ionicons 
                name="shield-checkmark" 
                size={getResponsiveValue(30, 35, 40)} 
                color={colors.white} 
              />
            </View>

            <Text style={styles.otpTitle}>Verify Emergency Code</Text>
            <Text style={styles.otpSubtitle}>
              We've sent a 6-digit verification code to{'\n'}
              <Text style={styles.emailHighlight}>{email}</Text>
            </Text>

            {/* OTP Input */}
            <View style={styles.otpInputContainer}>
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => inputRefs.current[index] = ref}
                  style={[
                    styles.otpDigitInput,
                    digit && styles.otpDigitInputFilled,
                    error && styles.otpDigitInputError
                  ]}
                  value={digit}
                  onChangeText={(value) => handleOTPChange(value, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                  keyboardType="numeric"
                  maxLength={1}
                  textAlign="center"
                />
              ))}
            </View>

            {/* Error Message */}
            {error ? (
              <Animated.View style={styles.errorContainer}>
                <Ionicons 
                  name="alert-circle" 
                  size={getResponsiveValue(14, 15, 16)} 
                  color={colors.danger[500]} 
                  style={styles.errorIcon} 
                />
                <Text style={styles.errorText}>{error}</Text>
              </Animated.View>
            ) : null}

            {/* Verify Button */}
            <TouchableOpacity 
              onPress={handleSubmit} 
              disabled={loading || otp.join('').length !== 6} 
              style={[
                styles.primaryButton,
                (loading || otp.join('').length !== 6) && styles.primaryButtonDisabled
              ]}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={loading || otp.join('').length !== 6 ? [colors.neutral[300], colors.neutral[400]] : [colors.success[500], colors.success[600]]}
                style={styles.buttonGradient}
              >
                {loading ? (
                  <View style={styles.loadingButton}>
                    <ActivityIndicator color={colors.white} size="small" />
                    <Text style={[styles.buttonText, { marginLeft: spacing.sm }]}>Verifying...</Text>
                  </View>
                ) : (
                  <Text style={styles.buttonText}>Verify & Continue</Text>
                )}
              </LinearGradient>
            </TouchableOpacity>

            {/* Resend Container */}
            <View style={styles.resendContainer}>
              {timeLeft === 0 ? (
                <TouchableOpacity onPress={resendOTP} style={styles.resendButton} activeOpacity={0.7}>
                  <Ionicons 
                    name="refresh" 
                    size={getResponsiveValue(14, 15, 16)} 
                    color={colors.accent[600]} 
                  />
                  <Text style={styles.resendText}>Resend Code</Text>
                </TouchableOpacity>
              ) : (
                <View style={styles.timerContainer}>
                  <Ionicons 
                    name="time" 
                    size={getResponsiveValue(14, 15, 16)} 
                    color={colors.neutral[500]} 
                  />
                  <Text style={[styles.timerText, { marginLeft: spacing.xs }]}>
                    Resend code in <Text style={styles.timerHighlight}>{formatTime(timeLeft)}</Text>
                  </Text>
                </View>
              )}
            </View>

            {/* Security Info */}
         
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default OTPVerification;