import React from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Linking,
  Alert,
  StyleSheet,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLanguage } from './LanguageContext';

const colors = {
  primary: { 100: '#e0f2fe', 500: '#0ea5e9', 600: '#0284c7', 700: '#0369a1' },
  danger: { 50: '#fef2f2', 500: '#ef4444', 600: '#dc2626', 700: '#b91c1c' },
  success: { 50: '#f0fdf4', 500: '#22c55e', 600: '#16a34a' },
  warning: { 50: '#fffbeb', 500: '#f59e0b', 600: '#d97706' },
  neutral: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 400: '#94a3b8', 
           500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a' },
  white: '#ffffff'
};

const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 40 };

const styles = StyleSheet.create({
  prominentHeading: { fontSize: 24, fontWeight: 'bold', color: '#000', textAlign: 'center', marginTop: 80, marginBottom: 4 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: colors.neutral[900], textAlign: 'center', flex: 1, marginTop: spacing.xl },
  prominentHeading: { fontSize: 28, fontWeight: 'bold', color: '#000', textAlign: 'center', marginTop: 16, marginBottom: 4 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: colors.neutral[900], textAlign: 'center', flex: 1, marginTop: spacing.xl },
  container: { flex: 1, backgroundColor: colors.primary[100] },
  header: { 
  flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  paddingHorizontal: spacing.lg, paddingTop: Platform.OS === 'ios' ? spacing.xl * 1.5 : spacing.xl, paddingBottom: spacing.md
  },
  backButton: { 
    width: 44, height: 44, borderRadius: 22, backgroundColor: colors.white,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#000', textAlign: 'center', flex: 1, marginTop: 40 },
  headerSubtitle: { fontSize: 14, marginBottom: 20, color: colors.neutral[600], textAlign: 'center', marginTop: 0 },
  
  emergencyBanner: {
    backgroundColor: colors.danger[50], marginHorizontal: spacing.lg, marginBottom: spacing.lg,
    padding: spacing.lg, borderRadius: 16, borderLeftWidth: 4, borderLeftColor: colors.danger[500]
  },
  bannerTitle: { fontSize: 18, fontWeight: '700', color: colors.danger[700], marginBottom: spacing.sm },
  bannerText: { fontSize: 14, color: colors.danger[600], lineHeight: 20 },
  
  section: { backgroundColor: colors.white, marginHorizontal: spacing.lg, marginBottom: spacing.lg, 
           borderRadius: 16, padding: spacing.lg, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, 
           shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.neutral[900], marginBottom: spacing.md },
  
  stepContainer: { flexDirection: 'row', marginBottom: spacing.lg },
  stepNumber: { 
    width: 32, height: 32, borderRadius: 16, backgroundColor: colors.primary[500],
    justifyContent: 'center', alignItems: 'center', marginRight: spacing.md
  },
  stepNumberText: { fontSize: 14, fontWeight: '700', color: colors.white },
  stepContent: { flex: 1 },
  stepTitle: { fontSize: 16, fontWeight: '600', color: colors.neutral[900], marginBottom: spacing.xs },
  stepDesc: { fontSize: 14, color: colors.neutral[600], lineHeight: 20 },
  
  dontItem: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.danger[50],
    padding: spacing.md, borderRadius: 12, marginBottom: spacing.sm
  },
  dontText: { fontSize: 14, color: colors.danger[700], marginLeft: spacing.sm, flex: 1 },
  
  emergencyCard: {
    backgroundColor: colors.danger[500], padding: spacing.lg, borderRadius: 16,
    marginHorizontal: spacing.lg, marginBottom: spacing.lg
  },
  emergencyTitle: { fontSize: 18, fontWeight: '700', color: colors.white, textAlign: 'center', marginBottom: spacing.sm },
  emergencyButton: { 
    backgroundColor: colors.white, padding: spacing.md, borderRadius: 12,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: spacing.sm
  },
  emergencyButtonText: { fontSize: 16, fontWeight: '600', color: colors.danger[500], marginLeft: spacing.sm },
  
  symptomItem: { 
    flexDirection: 'row', alignItems: 'flex-start', marginBottom: spacing.md,
    backgroundColor: colors.warning[50], padding: spacing.md, borderRadius: 12
  },
  symptomText: { fontSize: 14, color: colors.neutral[700], marginLeft: spacing.sm, flex: 1 },
  
  disclaimer: {
    backgroundColor: colors.neutral[50], padding: spacing.lg, borderRadius: 16,
    marginHorizontal: spacing.lg, marginBottom: spacing.xl, borderWidth: 1, borderColor: colors.neutral[200]
  },
  disclaimerTitle: { fontSize: 16, fontWeight: '600', color: colors.neutral[800], marginBottom: spacing.sm },
  disclaimerText: { fontSize: 12, color: colors.neutral[600], lineHeight: 18 }
});

const FirstAid = ({ navigation }) => {
  const { t } = useLanguage();

  const callEmergency = (number) => {
    Alert.alert(
      t('emergencyCall'),
      `Call ${number}?`,
      [
        { text: t('cancel'), style: 'cancel' },
        { text: t('call'), onPress: () => Linking.openURL(`tel:${number}`) }
      ]
    );
  };

  const steps = [
    { title: t('step1Title'), desc: t('step1Desc') },
    { title: t('step2Title'), desc: t('step2Desc') },
    { title: t('step3Title'), desc: t('step3Desc') },
    { title: t('step4Title'), desc: t('step4Desc') },
    { title: t('step5Title'), desc: t('step5Desc') },
    { title: t('step6Title'), desc: t('step6Desc') }
  ];

  const dontDos = [
    t('dontCutSuck'), t('dontIce'), t('dontTournique'),
    t('dontAlcohol'), t('dontDelay'), t('dontTraditional')
  ];

  const symptoms = [
    t('symptom1'), t('symptom2'), t('symptom3'),
    t('symptom4'), t('symptom5'), t('symptom6')
  ];

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#e0f2fe', '#f8fafc']} style={{ flex: 1 }}>
        <StatusBar barStyle="dark-content" backgroundColor="#e0f2fe" />
        
        <SafeAreaView style={{backgroundColor: 'transparent'}}>
          <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 32, marginBottom: 8, paddingHorizontal: 24}}>
            <Text style={[styles.prominentHeading, {textAlign: 'left', flex: 1}]}>{t('firstAidTitle')}</Text>
            <TouchableOpacity style={[styles.backButton, {marginLeft: 8, alignSelf: 'center'}]} onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={18} color={colors.neutral[700]} />
            </TouchableOpacity>
          </View>
          <View style={{marginLeft: 24, marginBottom: 8, alignItems: 'flex-start'}}>
            <Text style={styles.headerTitle}>{t('firstAidSubtitle')}</Text>
          </View>
        </SafeAreaView>

        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
          <View style={styles.emergencyBanner}>
            <Text style={styles.bannerTitle}>{t('warningTitle')}</Text>
            <Text style={styles.bannerText}>{t('warningText')}</Text>
          </View>

          <View style={styles.emergencyCard}>
            <Text style={styles.emergencyTitle}>{t('emergencyNumbers')}</Text>
            <TouchableOpacity style={styles.emergencyButton} onPress={() => callEmergency('108')}>
              <Ionicons name="call" size={20} color={colors.danger[500]} />
              <Text style={styles.emergencyButtonText}>{t('nationalEmergency')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.emergencyButton} onPress={() => callEmergency('102')}>
              <Ionicons name="medical" size={20} color={colors.danger[500]} />
              <Text style={styles.emergencyButtonText}>{t('ambulanceService')}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('immediateActions')}</Text>
            {steps.map((step, index) => (
              <View key={index} style={styles.stepContainer}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{index + 1}</Text>
                </View>
                <View style={styles.stepContent}>
                  <Text style={styles.stepTitle}>{step.title}</Text>
                  <Text style={styles.stepDesc}>{step.desc}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('doNotDo')}</Text>
            {dontDos.map((item, index) => (
              <View key={index} style={styles.dontItem}>
                <Ionicons name="close-circle" size={20} color={colors.danger[500]} />
                <Text style={styles.dontText}>{item}</Text>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('symptoms')}</Text>
            <Text style={[styles.stepDesc, { marginBottom: spacing.lg }]}>{t('symptomsDesc')}</Text>
            {symptoms.map((symptom, index) => (
              <View key={index} style={styles.symptomItem}>
                <Ionicons name="warning" size={16} color={colors.warning[500]} />
                <Text style={styles.symptomText}>{symptom}</Text>
              </View>
            ))}
          </View>

          <View style={styles.disclaimer}>
            <Text style={styles.disclaimerTitle}>{t('disclaimer')}</Text>
            <Text style={styles.disclaimerText}>{t('disclaimerText')}</Text>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default FirstAid;