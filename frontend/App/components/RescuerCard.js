import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Linking, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const colors = {
  primary: {
    500: '#0ea5e9',
    600: '#0284c7',
  },
  accent: {
    500: '#667eea',
    600: '#5a6fd8',
  },
  success: {
    500: '#34C759',
  },
  neutral: {
    100: '#f1f5f9',
    200: '#e2e8f0',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },
  white: '#ffffff',
};

const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
};

const typography = {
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
};

const shadows = {
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
};

const styles = StyleSheet.create({
  rescuerCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  rescuerInfo: {
    flex: 1,
  },
  rescuerName: {
    ...typography.h3,
    color: colors.neutral[900],
    marginBottom: spacing.xs,
  },
  rescuerDistance: {
    ...typography.body2,
    color: colors.neutral[600],
    marginBottom: spacing.xs,
  },
  rescuerExpertise: {
    ...typography.caption,
    color: colors.neutral[500],
    backgroundColor: colors.neutral[100],
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  cardBody: {
    marginTop: spacing.sm,
  },
  contactInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  contactText: {
    ...typography.body2,
    color: colors.neutral[700],
    marginLeft: spacing.sm,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  callButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.success[500],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 12,
    flex: 1,
    marginRight: spacing.sm,
    justifyContent: 'center',
  },
  messageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent[500],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 12,
    flex: 1,
    marginLeft: spacing.sm,
    justifyContent: 'center',
  },
  buttonText: {
    color: colors.white,
    fontWeight: '600',
    marginLeft: spacing.xs,
  },
});

const RescuerCard = ({ rescuer, index }) => {
  try {
    console.log('RescuerCard props:', rescuer);
  } catch (e) {}

  const nested = rescuer && rescuer.rescuer ? rescuer.rescuer : null;
  const phone = (rescuer && (rescuer.phone || rescuer.contact || rescuer.mobile)) || (nested && (nested.contact || nested.phone || nested.mobile)) || '';

  const handleCall = () => {
    if (!phone) {
      Alert.alert('No phone number', 'Phone number not available for this rescuer.');
      return;
    }
    Linking.openURL(`tel:${phone}`);
  };

  const handleMessage = () => {
    if (!phone) {
      Alert.alert('No phone number', 'Phone number not available for this rescuer.');
      return;
    }
    Linking.openURL(`sms:${phone}`);
  };

  return (
    <View style={styles.rescuerCard}>
      <View style={styles.cardHeader}>
        <View style={styles.rescuerInfo}>
          <Text style={styles.rescuerName}>{rescuer.name}</Text>
          <Text style={styles.rescuerDistance}>
  {typeof rescuer.distance === "number"
    ? `${rescuer.distance.toFixed(1)} km away`
    : "Distance N/A"}
</Text>

          <Text style={styles.rescuerExpertise}>{rescuer.expertise}</Text>
        </View>
        <Ionicons name="person-circle" size={40} color={colors.primary[500]} />
      </View>
      
      <View style={styles.cardBody}>
        <View style={styles.contactInfo}>
          <Ionicons name="call" size={16} color={colors.neutral[600]} />
          <Text style={styles.contactText}>{phone || (nested && (nested.contact || nested.phone)) || 'Not provided'}</Text>
        </View>
        <View style={styles.contactInfo}>
          <Ionicons name="time" size={16} color={colors.neutral[600]} />
          <Text style={styles.contactText}>Available: {rescuer.availability ?? (rescuer.available ? 'Yes' : (nested && nested.available ? 'Yes' : 'No'))}</Text>
        </View>
      </View>
      
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.callButton} onPress={handleCall}>
          <Ionicons name="call" size={16} color={colors.white} />
          <Text style={styles.buttonText}>Call</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.messageButton} onPress={handleMessage}>
          <Ionicons name="chatbox" size={16} color={colors.white} />
          <Text style={styles.buttonText}>Message</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default RescuerCard;