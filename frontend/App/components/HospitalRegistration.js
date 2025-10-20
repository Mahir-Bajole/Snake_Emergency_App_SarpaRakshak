import React, { useState, useRef, useEffect } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { BASE_URL } from '../config';
import { 
  View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, 
  StatusBar, SafeAreaView, Vibration, Animated, StyleSheet, Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';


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
  danger: {
    500: '#FF3B30',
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
  button: { fontSize: 16, fontWeight: '600', lineHeight: 20 },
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
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xxxl,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: spacing.xxxl,
    ...shadows.xl,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.success[500],
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: spacing.lg,
    ...shadows.md,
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
  inputContainer: {
    marginBottom: spacing.lg,
  },
  label: {
    ...typography.body2,
    color: colors.neutral[700],
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral[50],
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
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
  input: {
    flex: 1,
    ...typography.body1,
    color: colors.neutral[900],
    paddingVertical: spacing.sm,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent[500],
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 12,
    marginBottom: spacing.lg,
    ...shadows.sm,
  },
  locationButtonText: {
    ...typography.button,
    color: colors.white,
    marginLeft: spacing.sm,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral[50],
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.neutral[300],
    marginRight: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.success[500],
    borderColor: colors.success[500],
  },
  checkboxLabel: {
    ...typography.body2,
    color: colors.neutral[900],
    fontWeight: '500',
    flex: 1,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 59, 48, 0.1)',
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 59, 48, 0.2)',
  },
  errorText: {
    ...typography.body2,
    color: colors.danger[500],
    flex: 1,
    marginLeft: spacing.sm,
  },
  submitButton: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: spacing.md,
    ...shadows.md,
  },
  submitButtonDisabled: {
    opacity: 0.6,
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
  backButton: {
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  backButtonText: {
    ...typography.body2,
    color: colors.neutral[600],
    fontWeight: '500',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const HospitalRegistration = ({ navigation, route }) => {
  const prefill = route?.params?.prefill || null;
  const isResubmission = route?.params?.resubmission || false;
  const [formData, setFormData] = useState({
    name: prefill?.name || '',
    contact: prefill?.contact || prefill?.phone || '',
    address: prefill?.address || '',
    latitude: prefill?.latitude ? String(prefill.latitude) : '',
    longitude: prefill?.longitude ? String(prefill.longitude) : '',
    hasAntivenom: prefill?.hasAntivenom || false,
  });
  
  const [focused, setFocused] = useState('');
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [error, setError] = useState('');
  
  const slideAnim = useRef(new Animated.Value(50)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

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
      })
    ]).start();
  }, []);

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const getCurrentLocation = async () => {
    try {
      setLocationLoading(true);
      setError('');

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setError('Location permission denied');
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      setFormData(prev => ({
        ...prev,
        latitude: location.coords.latitude.toFixed(6),
        longitude: location.coords.longitude.toFixed(6),
      }));

      Vibration.vibrate(50);
      Alert.alert('Success', 'Location retrieved successfully!');

    } catch (err) {
      console.error('Location error:', err);
      setError('Unable to get location. Please enter manually.');
    } finally {
      setLocationLoading(false);
    }
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Hospital name is required');
      return false;
    }
    if (!formData.contact.trim()) {
      setError('Contact number is required');
      return false;
    }
    if (!formData.address.trim()) {
      setError('Address is required');
      return false;
    }
    if (!formData.latitude || !formData.longitude) {
      setError('Location coordinates are required');
      return false;
    }

    const lat = parseFloat(formData.latitude);
    const lng = parseFloat(formData.longitude);
    if (isNaN(lat) || isNaN(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      setError('Invalid coordinates. Please check latitude and longitude.');
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      Vibration.vibrate(100);
      return;
    }

    setLoading(true);
    setError('');
    Vibration.vibrate(50);

    try {
      const payload = {
        name: formData.name.trim(),
        address: formData.address.trim(),
        longitude: parseFloat(formData.longitude),
        latitude: parseFloat(formData.latitude),
        hasAntivenom: formData.hasAntivenom,
        contact: formData.contact.trim(),
      };

      const response = await fetch(`${BASE_URL}/api/register/hospital`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || 'Registration failed');
      }

      const result = await response.json();
      console.log('Hospital registered:', result);

      navigation.navigate('HospitalStatus', { hospitalId: result.id, hospital: result });

      if (!isResubmission) {
        setFormData({
          name: '',
          contact: '',
          address: '',
          latitude: '',
          longitude: '',
          hasAntivenom: false,
        });
      }

    } catch (err) {
      console.error('Registration error:', err);
      
      let errorMessage = 'Registration failed. Please try again.';
      
      if (err.message.includes('duplicate key') || 
          err.message.includes('already exists') || 
          err.message.includes('violates unique constraint') ||
          err.message.includes('PSQLException')) {
        errorMessage = '⚠️ Database synchronization issue detected. This is a temporary server-side problem. Please try again in a few moments or contact technical support.';
      } else if (err.message.includes('Network request failed') || 
                 err.message.includes('Failed to fetch') ||
                 err.message.includes('network')) {
        errorMessage = '🌐 Network error. Please check your internet connection and try again.';
      } else if (err.message.includes('validation') || 
                 err.message.includes('Invalid') ||
                 err.message.includes('required')) {
        errorMessage = '📝 Invalid data provided. Please check your inputs and try again.';
      } else if (err.message.includes('timeout') || 
                 err.message.includes('Timeout')) {
        errorMessage = '⏱️ Request timeout. Server might be busy. Please try again.';
      } else if (err.message.includes('500') || 
                 err.message.includes('Internal Server Error')) {
        errorMessage = '🔧 Server error. Please try again or contact technical support.';
      } else if (err.message) {
        errorMessage = `❌ ${err.message}`;
      }
      
      setError(errorMessage);
      Vibration.vibrate([0, 100, 50, 100]);
      
      if (err.message.includes('duplicate key') || 
          err.message.includes('PSQLException') || 
          err.message.includes('violates unique constraint')) {
        Alert.alert(
          'Database Issue',
          'A database synchronization problem occurred. Your registration data is valid, but the server needs a quick fix. Please contact the development team with this error code: PSQL_DUPLICATE_KEY',
          [
            { text: 'OK', style: 'default' },
            { 
              text: 'Retry', 
              style: 'default',
              onPress: () => {
                setError('');
                setTimeout(() => {
                }, 2000);
              }
            }
          ]
        );
      }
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
            {/* Icon */}
            <View style={styles.iconContainer}>
              <Ionicons name="medical" size={40} color={colors.white} />
            </View>

            <Text style={styles.title}>Register Hospital</Text>
            <Text style={styles.subtitle}>
              Join our network to provide emergency snake bite treatment
            </Text>

            {/* Hospital Name */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Hospital Name *</Text>
              <View style={[
                styles.inputWrapper,
                focused === 'name' && styles.inputWrapperFocused,
                error && !formData.name && styles.inputWrapperError
              ]}>
                <Ionicons 
                  name="business" 
                  size={20} 
                  color={focused === 'name' ? colors.accent[500] : colors.neutral[400]} 
                />
                <TextInput
                  style={styles.input}
                  placeholder="Enter hospital name"
                  placeholderTextColor={colors.neutral[400]}
                  value={formData.name}
                  onChangeText={(value) => updateField('name', value)}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused('')}
                />
              </View>
            </View>

            {/* Contact */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Contact Number *</Text>
              <View style={[
                styles.inputWrapper,
                focused === 'contact' && styles.inputWrapperFocused,
                error && !formData.contact && styles.inputWrapperError
              ]}>
                <Ionicons 
                  name="call" 
                  size={20} 
                  color={focused === 'contact' ? colors.accent[500] : colors.neutral[400]} 
                />
                <TextInput
                  style={styles.input}
                  placeholder="Enter contact number"
                  placeholderTextColor={colors.neutral[400]}
                  value={formData.contact}
                  onChangeText={(value) => updateField('contact', value)}
                  keyboardType="phone-pad"
                  onFocus={() => setFocused('contact')}
                  onBlur={() => setFocused('')}
                />
              </View>
            </View>

            {/* Address */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Address *</Text>
              <View style={[
                styles.inputWrapper,
                focused === 'address' && styles.inputWrapperFocused,
                error && !formData.address && styles.inputWrapperError
              ]}>
                <Ionicons 
                  name="location" 
                  size={20} 
                  color={focused === 'address' ? colors.accent[500] : colors.neutral[400]} 
                />
                <TextInput
                  style={[styles.input, styles.textArea]}
                  placeholder="Enter full address"
                  placeholderTextColor={colors.neutral[400]}
                  value={formData.address}
                  onChangeText={(value) => updateField('address', value)}
                  multiline
                  numberOfLines={3}
                  onFocus={() => setFocused('address')}
                  onBlur={() => setFocused('')}
                />
              </View>
            </View>

            {/* Get Location Button */}
            <TouchableOpacity 
              style={styles.locationButton}
              onPress={getCurrentLocation}
              disabled={locationLoading}
            >
              {locationLoading ? (
                <ActivityIndicator color={colors.white} size="small" />
              ) : (
                <>
                  <Ionicons name="navigate" size={20} color={colors.white} />
                  <Text style={styles.locationButtonText}>Get Current Location</Text>
                </>
              )}
            </TouchableOpacity>

            {/* Latitude */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Latitude *</Text>
              <View style={[
                styles.inputWrapper,
                focused === 'latitude' && styles.inputWrapperFocused,
                error && !formData.latitude && styles.inputWrapperError
              ]}>
                <Ionicons 
                  name="pin" 
                  size={20} 
                  color={focused === 'latitude' ? colors.accent[500] : colors.neutral[400]} 
                />
                <TextInput
                  style={styles.input}
                  placeholder="e.g., 19.0760"
                  placeholderTextColor={colors.neutral[400]}
                  value={formData.latitude}
                  onChangeText={(value) => updateField('latitude', value)}
                  keyboardType="numeric"
                  onFocus={() => setFocused('latitude')}
                  onBlur={() => setFocused('')}
                />
              </View>
            </View>

            {/* Longitude */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Longitude *</Text>
              <View style={[
                styles.inputWrapper,
                focused === 'longitude' && styles.inputWrapperFocused,
                error && !formData.longitude && styles.inputWrapperError
              ]}>
                <Ionicons 
                  name="pin" 
                  size={20} 
                  color={focused === 'longitude' ? colors.accent[500] : colors.neutral[400]} 
                />
                <TextInput
                  style={styles.input}
                  placeholder="e.g., 72.8777"
                  placeholderTextColor={colors.neutral[400]}
                  value={formData.longitude}
                  onChangeText={(value) => updateField('longitude', value)}
                  keyboardType="numeric"
                  onFocus={() => setFocused('longitude')}
                  onBlur={() => setFocused('')}
                />
              </View>
            </View>

            {/* Antivenom Checkbox */}
            <TouchableOpacity 
              style={styles.checkboxContainer}
              onPress={() => updateField('hasAntivenom', !formData.hasAntivenom)}
              activeOpacity={0.7}
            >
              <View style={[styles.checkbox, formData.hasAntivenom && styles.checkboxChecked]}>
                {formData.hasAntivenom && (
                  <Ionicons name="checkmark" size={16} color={colors.white} />
                )}
              </View>
              <Text style={styles.checkboxLabel}>Has Anti-venom Available</Text>
            </TouchableOpacity>

            {/* Error Message */}
            {error ? (
              <View style={styles.errorContainer}>
                <Ionicons name="alert-circle" size={20} color={colors.danger[500]} />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            {/* Submit Button */}
            <TouchableOpacity
              style={[styles.submitButton, loading && styles.submitButtonDisabled]}
              onPress={handleSubmit}
              disabled={loading}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={loading ? [colors.neutral[300], colors.neutral[400]] : [colors.success[500], colors.success[600]]}
                style={styles.buttonGradient}
              >
                {loading ? (
                  <View style={styles.loadingContainer}>
                    <ActivityIndicator color={colors.white} size="small" />
                    <Text style={[styles.buttonText, { marginLeft: spacing.sm }]}>Registering...</Text>
                  </View>
                ) : (
                  <Text style={styles.buttonText}>Register Hospital</Text>
                )}
              </LinearGradient>
            </TouchableOpacity>

            {/* Back Button */}
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.backButtonText}>← Back to Registration Options</Text>
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default HospitalRegistration;