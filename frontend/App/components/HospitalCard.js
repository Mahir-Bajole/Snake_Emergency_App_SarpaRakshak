import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Animated, Linking, Vibration, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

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
  transparent: 'transparent',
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
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 18,
  },
};

const shadows = {
  sm: {
    shadowColor: colors.neutral[300],
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: colors.neutral[300],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  lg: {
    shadowColor: colors.neutral[300],
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 8,
  },
  xl: {
    shadowColor: colors.neutral[300],
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.1,
    shadowRadius: 25,
    elevation: 12,
  },
};

const styles = {
  hospitalCard: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: spacing.lg,
    backgroundColor: colors.white,
    ...shadows.lg,
  },
  hospitalCardContent: {
    padding: spacing.md,
    borderRadius: 16,
  },
  hospitalHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  hospitalIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.primary[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  hospitalInfo: {
    flex: 1,
  },
  hospitalName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.neutral[900],
    marginBottom: spacing.xs,
  },
  hospitalAddress: {
    fontSize: 13,
    color: colors.neutral[600],
    marginBottom: spacing.xs,
    lineHeight: 18,
  },
  distanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  distanceIcon: {
    marginRight: spacing.xs,
    color: colors.primary[500],
  },
  distanceText: {
    fontSize: 13,
    color: colors.primary[600],
    fontWeight: '500',
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
    marginBottom: spacing.sm,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailIcon: {
    marginRight: spacing.xs,
    color: colors.neutral[500],
    fontSize: 12,
  },
  detailText: {
    fontSize: 11,
    color: colors.neutral[600],
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  directionsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.primary[50],
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.primary[100],
  },
  directionsText: {
    fontSize: 12,
    color: colors.primary[700],
    fontWeight: '500',
    marginLeft: spacing.xs,
  },
  callButton: {
    borderRadius: 10,
    overflow: 'hidden',
    ...shadows.sm,
    minWidth: 120,
  },
  callButtonGradient: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  callButtonIcon: {
    marginRight: spacing.xs,
  },
  callButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.white,
  },
};

const HospitalCard = ({ hospital, index }) => {
  const slideAnim = useRef(new Animated.Value(50)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        delay: index * 100,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        delay: index * 100,
        useNativeDriver: true,
      })
    ]).start();
  }, [index]);

  const handleCall = () => {
    Vibration.vibrate(50);
    Linking.openURL(`tel:${hospital.contact || hospital.phone}`);
  };

  const handleDirections = () => {
    const url = Platform.select({
      ios: `maps:0,0?q=${hospital.latitude},${hospital.longitude}(${hospital.name})`,
      android: `geo:0,0?q=${hospital.latitude},${hospital.longitude}(${hospital.name})`
    });
    Linking.openURL(url);
  };

  return (
    <Animated.View 
      style={[
        styles.hospitalCard,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }]
        }
      ]}
    >
      <View style={styles.hospitalCardContent}>
        <View style={styles.hospitalHeader}>
          <LinearGradient
            colors={[colors.primary[500], colors.accent[500]]}
            style={styles.hospitalIconContainer}
          >
            <Ionicons name="medical" size={20} color={colors.white} />
          </LinearGradient>
          <View style={styles.hospitalInfo}>
            <Text style={styles.hospitalName} numberOfLines={1}>{hospital.name}</Text>
            <Text style={styles.hospitalAddress} numberOfLines={2}>{hospital.address}</Text>
            {hospital.distance !== undefined && (
              <View style={styles.distanceContainer}>
                <Ionicons name="location" size={12} style={styles.distanceIcon} />
                <Text style={styles.distanceText}>{hospital.distance.toFixed(1)} km away</Text>
              </View>
            )}
          </View>
        </View>
        
        <View style={styles.detailsRow}>
          <View style={styles.detailItem}>
            <Ionicons name="time" size={12} style={styles.detailIcon} />
            <Text style={styles.detailText}>24/7 Emergency</Text>
          </View>
          <View style={styles.detailItem}>
           
            <Text style={styles.detailText}>{hospital.contact || hospital.phone}</Text>
          </View>
        </View>
        
        <View style={styles.actionRow}>
          <TouchableOpacity 
            onPress={handleDirections}
            style={styles.directionsButton}
            activeOpacity={0.7}
          >
            <Ionicons name="navigate" size={14} color={colors.primary[700]} />
            <Text style={styles.directionsText}>Directions</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            onPress={handleCall} 
            style={styles.callButton}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={[colors.danger[500], colors.danger[600]]}
              style={styles.callButtonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Ionicons name="call" size={14} color={colors.white} style={styles.callButtonIcon} />
              <Text style={styles.callButtonText}>Call Now</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
};

export default HospitalCard;