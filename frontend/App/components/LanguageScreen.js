import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLanguage } from './LanguageContext';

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
  },
  spacer: {
    width: 44,
  },
  contentContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  languageCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    ...shadows.md,
  },
  languageIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  languageContent: {
    flex: 1,
  },
  languageName: {
    ...typography.body1,
    color: colors.neutral[900],
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  languageNative: {
    ...typography.body2,
    color: colors.neutral[600],
  },
  selectedIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.success[500],
    justifyContent: 'center',
    alignItems: 'center',
  },
});

const LanguageScreen = ({ navigation }) => {
  const { language, changeLanguage, t } = useLanguage();

  const languages = [
    {
      id: 'english',
      name: 'English',
      nativeName: 'English',
      icon: 'language',
    },
    {
      id: 'hindi',
      name: 'Hindi',
      nativeName: 'हिन्दी',
      icon: 'language',
    },
    {
      id: 'marathi',
      name: 'Marathi',
      nativeName: 'मराठी',
      icon: 'language',
    },
  ];

  const handleLanguageSelect = (lang) => {
    changeLanguage(lang);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient colors={['#e0f2fe', '#f8fafc', '#ffffff']} style={styles.gradientContainer}>
        <StatusBar barStyle="dark-content" backgroundColor="#e0f2fe" />
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            activeOpacity={0.8}
          >
            <Ionicons name="arrow-back" size={24} color={colors.neutral[700]} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Language</Text>
          <View style={styles.spacer} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
        >
          {languages.map((lang) => (
            <TouchableOpacity
              key={lang.id}
              style={styles.languageCard}
              onPress={() => handleLanguageSelect(lang.id)}
              activeOpacity={0.7}
            >
              <View style={styles.languageIcon}>
                <Ionicons name={lang.icon} size={20} color={colors.primary[500]} />
              </View>
              <View style={styles.languageContent}>
                <Text style={styles.languageName}>{lang.name}</Text>
                <Text style={styles.languageNative}>{lang.nativeName}</Text>
              </View>
              {language === lang.id && (
                <View style={styles.selectedIndicator}>
                  <Ionicons name="checkmark" size={16} color={colors.white} />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default LanguageScreen;