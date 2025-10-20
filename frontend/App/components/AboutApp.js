import React, { useState, useRef, useEffect } from 'react';
import { useContext } from 'react';
import { LanguageContext } from './LanguageContext';
import {
  Animated,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Platform,
  StyleSheet,
  Linking
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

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


  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.sm,
  },
  headerTitle: {
  ...typography.h2,
  color: colors.neutral[900],
  fontWeight: '700',
  flex: 1,
  textAlign: 'center',
  marginHorizontal: spacing.md,
  marginTop: spacing.xl,
  },
  spacer: {
    width: 44,
  },


  contentContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
  },

  heroSection: {
    alignItems: 'center',
    marginBottom: spacing.xxxl,
    paddingVertical: spacing.xl,
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 30,
    backgroundColor: colors.accent[500],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
    ...shadows.lg,
  },
  appName: {
    ...typography.h1,
    color: colors.neutral[900],
    fontWeight: '700',
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  appTagline: {
    ...typography.body1,
    color: colors.neutral[600],
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  versionBadge: {
    backgroundColor: colors.success[100],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.success[200],
  },
  versionText: {
    ...typography.caption,
    color: colors.success[700],
    fontWeight: '600',
  },


  descriptionSection: {
    marginBottom: spacing.xxxl,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.neutral[900],
    fontWeight: '700',
    marginBottom: spacing.md,
  },
  descriptionCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: spacing.lg,
    ...shadows.md,
  },
  descriptionText: {
    ...typography.body1,
    color: colors.neutral[600],
    lineHeight: 26,
  },


  featuresSection: {
    marginBottom: spacing.xxxl,
  },
  featureCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: spacing.lg,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'flex-start',
    ...shadows.md,
  },
  featureIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
    ...shadows.sm,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    ...typography.body1,
    color: colors.neutral[900],
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  featureDescription: {
    ...typography.body2,
    color: colors.neutral[600],
    lineHeight: 22,
  },
  statsSection: {
    marginBottom: spacing.xxxl,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  statCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: spacing.lg,
    alignItems: 'center',
    width: (width - spacing.lg * 3) / 2,
    ...shadows.sm,
  },
  statNumber: {
    ...typography.h2,
    color: colors.accent[600],
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  statLabel: {
    ...typography.caption,
    color: colors.neutral[500],
    textAlign: 'center',
    fontWeight: '600',
  },
  contactSection: {
    marginBottom: spacing.xl,
  },
  contactCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: spacing.lg,
    ...shadows.md,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  contactIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.neutral[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  contactText: {
    ...typography.body1,
    color: colors.neutral[700],
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  footerText: {
    ...typography.body2,
    color: colors.neutral[500],
    textAlign: 'center',
    lineHeight: 22,
  },
});

const AboutApp = ({ navigation }) => {
  const { t } = useContext(LanguageContext);
  const slideAnim = useRef(new Animated.Value(-50)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const floatAnims = useRef([...Array(8)].map(() => new Animated.Value(0))).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();
    floatAnims.forEach((anim, index) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: 1,
            duration: 2000 + (index * 200),
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0,
            duration: 2000 + (index * 200),
            useNativeDriver: true,
          }),
        ])
      ).start();
    });
  }, []);

  const features = [
    {
      id: 1,
      icon: 'medical-outline',
      title: 'Nearby Hospitals',
      description: 'Find emergency hospitals and medical centers near your location with real-time distance and contact information.',
      color: colors.danger[500],
      bgColor: colors.danger[100],
    },
    {
      id: 2,
      icon: 'people-outline',
      title: 'Snake Rescuers',
      description: 'Connect with certified snake rescuers and wildlife experts who can safely handle snake encounters.',
      color: colors.success[500],
      bgColor: colors.success[100],
    },
    {
      id: 3,
      icon: 'camera-outline',
      title: 'Snake Identification',
      description: 'Identify snake species using AI-powered image recognition or detailed description matching.',
      color: colors.warning[500],
      bgColor: colors.warning[100],
    },
    {
      id: 4,
      icon: 'location-outline',
      title: 'GPS Navigation',
      description: 'Get turn-by-turn directions to hospitals and rescuer locations using integrated maps.',
      color: colors.primary[500],
      bgColor: colors.primary[100],
    },
    {
      id: 5,
      icon: 'call-outline',
      title: 'Emergency Contacts',
      description: 'Quick access to emergency helplines and one-tap calling for urgent situations.',
      color: colors.accent[500],
      bgColor: colors.accent[100],
    },
    {
      id: 6,
      icon: 'shield-checkmark-outline',
      title: '24/7 Availability',
      description: 'Round-the-clock access to emergency services and real-time rescue coordination.',
      color: colors.neutral[600],
      bgColor: colors.neutral[100],
    },
  ];

  const stats = [
    { number: '500+', label: 'Hospitals Listed' },
    { number: '200+', label: 'Certified Rescuers' },
    { number: '95%', label: 'Species Accuracy' },
    { number: '24/7', label: 'Support Available' },
  ];

  const getFloatingStyle = (index) => ({
    transform: [
      {
        translateY: floatAnims[index % floatAnims.length].interpolate({
          inputRange: [0, 1],
          outputRange: [0, -8],
        }),
      },
    ],
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient colors={['#e0f2fe', '#f8fafc', '#ffffff']} style={styles.gradientContainer}>
        <StatusBar barStyle="dark-content" backgroundColor="#e0f2fe" />
        
        <Animated.View style={[
          styles.header,
          { 
            transform: [{ translateY: slideAnim }],
            opacity: fadeAnim 
          }
        ]}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            activeOpacity={0.8}
          >
            <Ionicons name="arrow-back" size={24} color={colors.neutral[700]} />
          </TouchableOpacity>
              <Text style={styles.headerTitle}>{t('aboutApp')}</Text>
          <View style={styles.spacer} />
        </Animated.View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
        >
          
          <Animated.View style={[
            styles.heroSection,
            { opacity: fadeAnim }
          ]}>
            <Animated.View style={[
              styles.logoContainer,
              getFloatingStyle(0)
            ]}>
              <Ionicons name="shield-checkmark" size={48} color={colors.white} />
            </Animated.View>
                <Text style={styles.appName}>{t('appName')}</Text>
                <Text style={styles.appTagline}>{t('appTagline')}</Text>
                <View style={styles.versionBadge}>
                  <Text style={styles.versionText}>{t('version')}</Text>
                </View>
          </Animated.View>
          
          <Animated.View style={[
            styles.descriptionSection,
            { opacity: fadeAnim }
          ]}>
                <Text style={styles.sectionTitle}>{t('whatWeDo')}</Text>
            <Animated.View style={[
              styles.descriptionCard,
              getFloatingStyle(1)
            ]}>
                  <Text style={styles.descriptionText}>{t('aboutDescription')}</Text>
            </Animated.View>
          </Animated.View>
          
          <Animated.View style={[
            styles.featuresSection,
            { opacity: fadeAnim }
          ]}>
                <Text style={styles.sectionTitle}>{t('keyFeatures')}</Text>
            {features.map((feature, index) => (
              <Animated.View
                key={feature.id}
                style={[
                  styles.featureCard,
                  getFloatingStyle(index + 2),
                  { 
                    transform: [
                      ...getFloatingStyle(index + 2).transform,
                      { 
                        translateX: slideAnim.interpolate({
                          inputRange: [-50, 0],
                          outputRange: [index % 2 === 0 ? -50 : 50, 0],
                        })
                      }
                    ]
                  }
                ]}
              >
                <View style={[
                  styles.featureIconContainer,
                  { backgroundColor: feature.bgColor }
                ]}>
                  <Ionicons name={feature.icon} size={28} color={feature.color} />
                </View>
                <View style={styles.featureContent}>
                      <Text style={styles.featureTitle}>{t(`feature${feature.id}Title`)}</Text>
                      <Text style={styles.featureDescription}>{t(`feature${feature.id}Desc`)}</Text>
                </View>
              </Animated.View>
            ))}
          </Animated.View>
          
          <Animated.View style={[
            styles.statsSection,
            { opacity: fadeAnim }
          ]}>
                <Text style={styles.sectionTitle}>{t('ourImpact')}</Text>
            <View style={styles.statsContainer}>
              {stats.map((stat, index) => (
                <Animated.View
                  key={index}
                  style={[
                    styles.statCard,
                    getFloatingStyle(index + 4)
                  ]}
                >
                  <Text style={styles.statNumber}>{stat.number}</Text>
                      <Text style={styles.statLabel}>{t(`stat${index+1}Label`)}</Text>
                </Animated.View>
              ))}
            </View>
          </Animated.View>
          
          <Animated.View style={[
            styles.contactSection,
            { opacity: fadeAnim }
          ]}>
                <Text style={styles.sectionTitle}>{t('getInTouch')}</Text>
            <Animated.View style={[
              styles.contactCard,
              getFloatingStyle(6)
            ]}>
              <TouchableOpacity 
                style={styles.contactItem}
                onPress={() => Linking.openURL('mailto:support@sarparakshak.com')}
                activeOpacity={0.8}
              >
                <View style={styles.contactIconContainer}>
                  <Ionicons name="mail-outline" size={24} color={colors.primary[500]} />
                </View>
                    <Text style={styles.contactText}>{t('supportEmail')}</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.contactItem, { borderBottomWidth: 0 }]}
                onPress={() => Linking.openURL('tel:+911234567890')}
                activeOpacity={0.8}
              >
                <View style={styles.contactIconContainer}>
                  <Ionicons name="call-outline" size={24} color={colors.success[500]} />
                </View>
                    <Text style={styles.contactText}>{t('supportPhone')}</Text>
              </TouchableOpacity>
            </Animated.View>
          </Animated.View>
          
          <Animated.View style={[
            styles.footer,
            { opacity: fadeAnim }
          ]}>
            <Text style={styles.footerText}>
              Made with ❤️ for safer communities{'\n'}
              © 2024 SARPARAKSHAK. All rights reserved.
            </Text>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default AboutApp;