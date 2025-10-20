import React, { useState, useRef, useEffect } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { BASE_URL } from '../config';
import { 
  View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, 
  StatusBar, SafeAreaView, Vibration, Animated, StyleSheet, Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as TaskManager from 'expo-task-manager';
import { Platform } from 'react-native';

const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
};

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
    backgroundColor: colors.accent[500],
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
    backgroundColor: colors.accent[500],
    borderColor: colors.accent[500],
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

const RescuerRegistration = ({ navigation, route }) => {
  const prefill = route?.params?.prefill || null;
  const isResubmission = route?.params?.resubmission || false;

  const [formData, setFormData] = useState({
    name: prefill?.name || '',
    contact: prefill?.contact || prefill?.phone || '',
    address: prefill?.address || '',
    latitude: prefill?.latitude ? String(prefill.latitude) : '',
    longitude: prefill?.longitude ? String(prefill.longitude) : '',
    available: prefill?.available ?? true,
  });
  
  const [focused, setFocused] = useState('');
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [error, setError] = useState('');
  
  const slideAnim = useRef(new Animated.Value(50)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const locationSubscriptionRef = useRef(null);
  const lastSentLocationRef = useRef({ latitude: null, longitude: null });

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

  useEffect(() => {
    const initWatcher = async () => {
      try {
        const storedId = await AsyncStorage.getItem('rescuerId');
        if (storedId) {
          startLocationWatcher(Number(storedId));
        }
      } catch (e) {
        console.warn('Error reading rescuerId from storage', e);
      }
    };
    initWatcher();

    return () => {
      if (locationSubscriptionRef.current && locationSubscriptionRef.current.remove) {
        locationSubscriptionRef.current.remove();
      }
    };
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

  const haversineMeters = (lat1, lon1, lat2, lon2) => {
    const toRad = (v) => v * Math.PI / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const LOCATION_TASK_NAME = 'RESCUER_LOCATION_TASK';

  TaskManager.defineTask(LOCATION_TASK_NAME, async ({ data, error }) => {
    try {
      if (error) {
        console.error('Background location task error:', error);
        return;
      }
      if (!data) return;
      const { locations } = data;
      if (!locations || locations.length === 0) return;

      const loc = locations[0].coords;
      const latitude = loc.latitude;
      const longitude = loc.longitude;

      const rescuerId = await AsyncStorage.getItem('rescuerId');
      if (!rescuerId) return;

      const lastStr = await AsyncStorage.getItem('lastSentLocation');
      const last = lastStr ? JSON.parse(lastStr) : { latitude: null, longitude: null };
      const moved = (last.latitude == null || last.longitude == null) ? Infinity : haversineMeters(last.latitude, last.longitude, latitude, longitude);

      if (last.latitude == null || moved >= 200) {
        try {
          const token = await AsyncStorage.getItem('authToken');
          const headers = { 'Content-Type': 'application/json' };
          if (token) headers['Authorization'] = `Bearer ${token}`;
          const res = await fetch(`${BASE_URL}/api/rescuer/${rescuerId}/location/check`, {
            method: 'PUT',
            headers,
            body: JSON.stringify({ latitude, longitude, thresholdMeters: 200 }),
          });
          if (res.ok) {
            const json = await res.json();
            if (json && json.updated) {
              await AsyncStorage.setItem('lastSentLocation', JSON.stringify({ latitude, longitude }));
            }
          } else {
            console.warn('Background location update failed:', await res.text());
          }
        } catch (e) {
          console.warn('Background location send error', e);
        }
      }
    } catch (e) {
      console.error('Background task unexpected error', e);
    }
  });

  const startLocationWatcher = async (rescuerId) => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.warn('Location permission not granted for watcher');
        return;
      }

      if (Platform.OS === 'android' || Platform.OS === 'ios') {
        try {
          const { status: bgStatus } = await Location.requestBackgroundPermissionsAsync();
          if (bgStatus !== 'granted') {
            console.log('Background location permission not granted; will use foreground watcher only');
          }
        } catch (e) {
        }
      }

      const subscription = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.High, timeInterval: 30 * 1000, distanceInterval: 50 },
        async (loc) => {
          try {
            const { latitude, longitude } = loc.coords;

            const last = lastSentLocationRef.current;
            if (last.latitude == null || last.longitude == null) {
              lastSentLocationRef.current = { latitude, longitude };
              await AsyncStorage.setItem('lastSentLocation', JSON.stringify({ latitude, longitude }));
              await sendLocationCheckUpdate(rescuerId, latitude, longitude);
              return;
            }

            const movedMeters = haversineMeters(last.latitude, last.longitude, latitude, longitude);
            if (movedMeters >= 200) {
              const success = await sendLocationCheckUpdate(rescuerId, latitude, longitude);
              if (success) {
                lastSentLocationRef.current = { latitude, longitude };
                await AsyncStorage.setItem('lastSentLocation', JSON.stringify({ latitude, longitude }));
              }
            }
          } catch (e) {
            console.warn('Watcher callback error', e);
          }
        }
      );

      locationSubscriptionRef.current = subscription;

      try {
        const hasStarted = await Location.hasStartedLocationUpdatesAsync(LOCATION_TASK_NAME);
        if (!hasStarted) {
          await Location.startLocationUpdatesAsync(LOCATION_TASK_NAME, {
            accuracy: Location.Accuracy.Balanced,
            timeInterval: 30000,
            distanceInterval: 50,
            foregroundService: {
              notificationTitle: 'SARPARAKSHAK',
              notificationBody: 'Tracking location for rescuer updates',
            },
            pausesUpdatesAutomatically: false,
          });
        }
      } catch (e) {
        console.log('Background location start skipped or failed', e);
      }
    } catch (e) {
      console.warn('Failed to start location watcher', e);
    }
  };

  const sendLocationCheckUpdate = async (rescuerId, latitude, longitude) => {
    const payload = { latitude, longitude, thresholdMeters: 200 };

    try {
      const lastAttemptStr = await AsyncStorage.getItem('lastLocationAttempt');
      const lastAttempt = lastAttemptStr ? parseInt(lastAttemptStr, 10) : 0;
      const now = Date.now();
      if (now - lastAttempt < 30_000) {
        console.log('Skipping send due to rate-limit');
        return false;
      }

      let attempt = 0;
      while (attempt < 4) {
        attempt++;
        await AsyncStorage.setItem('lastLocationAttempt', String(now));

        const token = await AsyncStorage.getItem('authToken');
        const headers = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = `Bearer ${token}`;

        try {
          const res = await fetch(`${BASE_URL}/api/rescuer/${rescuerId}/location/check`, {
            method: 'PUT',
            headers,
            body: JSON.stringify(payload),
          });

          if (res.status === 401) {
            const refreshed = await tryRefreshToken();
            if (refreshed) {
              continue;
            } else {
              console.warn('Unauthorized and refresh failed');
              return false;
            }
          }

          if (!res.ok) {
            const txt = await res.text();
            console.warn('Location check update failed', txt);
            await new Promise(r => setTimeout(r, backoff));
            backoff *= 2;
            continue;
          }

          const json = await res.json();
          if (json && json.updated) {
            console.log('Location updated on server for rescuer', rescuerId);
          } else {
            console.log('Location not updated (movement below threshold) for rescuer', rescuerId);
          }
          return true;
        } catch (e) {
          console.warn('Error sending location to server', e);
          await new Promise(r => setTimeout(r, backoff));
          backoff *= 2;
          continue;
        }
      }
      return false;
    } catch (e) {
      console.warn('sendLocationCheckUpdate outer error', e);
      return false;
    }
  };

  const tryRefreshToken = async () => {
    try {
      const refreshToken = await AsyncStorage.getItem('refreshToken');
      if (!refreshToken) return false;
      const res = await fetch(`${BASE_URL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });
      if (!res.ok) {
        console.warn('Refresh token failed', await res.text());
        return false;
      }
      const json = await res.json();
      if (json && json.token) {
        await AsyncStorage.setItem('authToken', json.token);
        if (json.refreshToken) await AsyncStorage.setItem('refreshToken', json.refreshToken);
        return true;
      }
      return false;
    } catch (e) {
      console.warn('tryRefreshToken error', e);
      return false;
    }
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Name is required');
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
      const referenceLng = 72.8777;
      
      const rescuerLat = parseFloat(formData.latitude);
      const rescuerLng = parseFloat(formData.longitude);
      const calculatedDistance = calculateDistance(referenceLat, referenceLng, rescuerLat, rescuerLng);

      const payload = {
        name: formData.name.trim(),
        contact: formData.contact.trim(),
        latitude: rescuerLat,
        longitude: rescuerLng,
        distance: calculatedDistance,
        address: formData.address.trim(),
        available: formData.available,
      };

      const response = await fetch(`${BASE_URL}/api/register/rescuer`, {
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
      console.log('Rescuer registered:', result);

      try {
        if (result && result.id) {
          await AsyncStorage.setItem('rescuerId', String(result.id));
          console.log('Saved rescuerId to AsyncStorage:', result.id);
          startLocationWatcher(result.id).catch(err => console.warn('start watcher err', err));
        }
      } catch (e) {
        console.warn('Failed to save rescuerId locally', e);
      }

      navigation.navigate('RescuerStatus', { rescuerId: result.id, rescuer: result });

      if (!isResubmission) {
        setFormData({
          name: '',
          contact: '',
          address: '',
          latitude: '',
          longitude: '',
          available: true,
        });
      }

    } catch (err) {
      console.error('Registration error:', err);
      setError(err.message || 'Registration failed. Please try again.');
      Vibration.vibrate([0, 100, 50, 100]);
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
              <Ionicons name="hand-left" size={40} color={colors.white} />
            </View>

            <Text style={styles.title}>Register Rescuer</Text>
            <Text style={styles.subtitle}>
              Join our network to help with snake rescue and emergency response
            </Text>

            {/* Rescuer Name */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Full Name *</Text>
              <View style={[
                styles.inputWrapper,
                focused === 'name' && styles.inputWrapperFocused,
                error && !formData.name && styles.inputWrapperError
              ]}>
                <Ionicons 
                  name="person" 
                  size={20} 
                  color={focused === 'name' ? colors.accent[500] : colors.neutral[400]} 
                />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your full name"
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

            {/* Available Checkbox */}
            <TouchableOpacity 
              style={styles.checkboxContainer}
              onPress={() => updateField('available', !formData.available)}
              activeOpacity={0.7}
            >
              <View style={[styles.checkbox, formData.available && styles.checkboxChecked]}>
                {formData.available && (
                  <Ionicons name="checkmark" size={16} color={colors.white} />
                )}
              </View>
              <Text style={styles.checkboxLabel}>Currently Available for Rescue Operations</Text>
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
                colors={loading ? [colors.neutral[300], colors.neutral[400]] : [colors.accent[500], colors.accent[600]]}
                style={styles.buttonGradient}
              >
                {loading ? (
                  <View style={styles.loadingContainer}>
                    <ActivityIndicator color={colors.white} size="small" />
                    <Text style={[styles.buttonText, { marginLeft: spacing.sm }]}>Registering...</Text>
                  </View>
                ) : (
                  <Text style={styles.buttonText}>Register Rescuer</Text>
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

export default RescuerRegistration;