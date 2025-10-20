import React, { useState, useRef, useEffect } from 'react';
import {
  Animated,
  Alert,
  Linking,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
  SafeAreaView,
  StatusBar,
  Modal,
  Platform,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import * as ImagePicker from 'expo-image-picker';
import { BASE_URL } from '../config';
import HospitalCard from './HospitalCard';
import RescuerCard from './RescuerCard';
import { useLanguage } from './LanguageContext';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const GOOGLE_TRANSLATE_API = 'https://translate.googleapis.com/translate_a/single';

const translateText = async (text, targetLang, retries = 1) => {
  if (!text || targetLang === 'english') return text;
  
  const langMap = {
    hindi: 'hi',
    marathi: 'mr',
    english: 'en'
  };
  
  const targetCode = langMap[targetLang] || 'en';
  
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const url = `${GOOGLE_TRANSLATE_API}?client=gtx&sl=en&tl=${targetCode}&dt=t&q=${encodeURIComponent(text)}`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`Translation failed: ${response.status}`);
      }
      
      const data = await response.json();
      if (data && data[0] && data[0][0] && data[0][0][0]) {
        return data[0][0][0];
      }
      return text;
    } catch (error) {
      console.error(`Translation attempt ${attempt + 1} failed:`, error);
      if (attempt === retries) {
        return text;
      }
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }
  return text;
};

const translateBatch = async (texts, targetLang) => {
  if (!texts || texts.length === 0 || targetLang === 'english') {
    return texts;
  }
  
  try {
    const results = [];
    for (const text of texts) {
      const translated = await translateText(text, targetLang);
      results.push(translated);
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    return results;
  } catch (error) {
    console.error('Batch translation error:', error);
    return texts;
  }
};

const colors = {
  blue: {
    50: '#eff6ff',
    100: '#dbeafe',
    600: '#2563eb',
  },
  indigo: {
    600: '#667eea',
  },
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    900: '#111827',
  },
  red: {
    100: '#fee2e2',
    600: '#dc2626',
  },
  orange: {
    100: '#ffedd5',
  },
  purple: {
    100: '#f3e8ff',
  },
  white: '#ffffff',
  black: '#000000',
};

const tw = StyleSheet.create({
  
  flex1: { flex: 1 },
  flexRow: { flexDirection: 'row' },
  itemsCenter: { alignItems: 'center' },
  itemsStart: { alignItems: 'flex-start' },
  justifyBetween: { justifyContent: 'space-between' },
  justifyCenter: { justifyContent: 'center' },
  justifyEnd: { justifyContent: 'flex-end' },
  flexShrink: { flexShrink: 1 },
  flexShrink0: { flexShrink: 0 },
  
  bgWhite: { backgroundColor: colors.white },
  bgBlue100: { backgroundColor: colors.blue[100] },
  bgGray50: { backgroundColor: colors.gray[50] },
  bgGray100: { backgroundColor: colors.gray[100] },
  bgGray200: { backgroundColor: colors.gray[200] },
  bgIndigo600: { backgroundColor: colors.indigo[600] },
  bgRed100: { backgroundColor: colors.red[100] },
  bgOrange100: { backgroundColor: colors.orange[100] },
  bgPurple100: { backgroundColor: colors.purple[100] },
  bgTransparent: { backgroundColor: 'transparent' },
  
  textGray500: { color: colors.gray[500] },
  textGray600: { color: colors.gray[600] },
  textGray700: { color: colors.gray[700] },
  textGray900: { color: colors.gray[900] },
  textWhite: { color: colors.white },
  textRed600: { color: colors.red[600] },
  textIndigo600: { color: colors.indigo[600] },
  
  p2: { padding: 8 },
  p4: { padding: 16 },
  p5: { padding: 20 },
  p6: { padding: 24 },
  px2: { paddingHorizontal: 8 },
  px4: { paddingHorizontal: 16 },
  px6: { paddingHorizontal: 24 },
  px8: { paddingHorizontal: 32 },
  py1: { paddingVertical: 4 },
  py4: { paddingVertical: 16 },
  py5: { paddingVertical: 20 },
  py6: { paddingVertical: 24 },
  py12: { paddingVertical: 48 },
  pt10: { paddingTop: 40 },
  pb6: { paddingBottom: 24 },
  
  mb1: { marginBottom: 4 },
  mb2: { marginBottom: 8 },
  mb3: { marginBottom: 12 },
  mb4: { marginBottom: 16 },
  mb6: { marginBottom: 24 },
  mb8: { marginBottom: 32 },
  mb10: { marginBottom: 40 },
  mt1: { marginTop: 4 },
  mt2: { marginTop: 8 },
  mt6: { marginTop: 24 },
  mr4: { marginRight: 16 },
  ml1: { marginLeft: 4 },
  
  w8: { width: 32 },
  w9: { width: 36 },
  w11: { width: 44 },
  h1: { height: 4 },
  h9: { height: 36 },
  h11: { height: 44 },
  h16: { height: 64 },
  hFull: { height: '100%' },
  minH200: { minHeight: 200 },
  maxW80: { maxWidth: '80%' },
  maxW90: { maxWidth: '90%' },
  
  borderGray100: { borderColor: colors.gray[100] },
  borderGray200: { borderColor: colors.gray[200] },
  borderB: { borderBottomWidth: 1 },
  borderT: { borderTopWidth: 1 },
  
  rounded: { borderRadius: 4 },
  roundedLg: { borderRadius: 8 },
  roundedXl: { borderRadius: 12 },
  rounded2xl: { borderRadius: 16 },
  rounded3xl: { borderRadius: 24 },
  roundedFull: { borderRadius: 9999 },
  roundedTFull: { borderTopLeftRadius: 9999, borderTopRightRadius: 9999 },
  roundedT3xl: { borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  
  textXs: { fontSize: 12 },
  textSm: { fontSize: 14 },
  textBase: { fontSize: 16 },
  textLg: { fontSize: 18 },
  textXl: { fontSize: 20 },
  text2xl: { fontSize: 24 },
  text3xl: { fontSize: 30 },
  fontMedium: { fontWeight: '500' },
  fontSemibold: { fontWeight: '600' },
  fontBold: { fontWeight: '700' },
  textCenter: { textAlign: 'center' },
  leadingNormal: { lineHeight: 24 },
  leadingRelaxed: { lineHeight: 28 },
  
  opacity60: { opacity: 0.6 },
  
  absolute: { position: 'absolute' },
  inset0: { top: 0, right: 0, bottom: 0, left: 0 },
  top0: { top: 0 },
  bottom0: { bottom: 0 },
  left0: { left: 0 },
  right0: { right: 0 },
  
  shadow: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  shadowMd: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  shadow2xl: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  
  gap2: { gap: 8 },
});

const Home = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [hospitals, setHospitals] = useState([]);
  const [rescuers, setRescuers] = useState([]);
  const [predicting, setPredicting] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [predictionModalVisible, setPredictionModalVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('hospitals');
  const [translating, setTranslating] = useState(false);
  const slideAnim = useRef(new Animated.Value(-50)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const locationSubscription = useRef(null);
  const { language, t } = useLanguage();

  const originalHospitalsRef = useRef([]);
  const originalRescuersRef = useRef([]);

  useEffect(() => {
    const translateExistingData = async () => {
      if (language === 'english') {
        if (originalHospitalsRef.current.length > 0) {
          setHospitals(originalHospitalsRef.current);
        }
        if (originalRescuersRef.current.length > 0) {
          setRescuers(originalRescuersRef.current);
        }
        return;
      }
      
      setTranslating(true);
      
      try {
        if (originalHospitalsRef.current.length > 0) {
          console.log('Translating hospitals to:', language);
          const translatedHospitals = [];
          
          for (const hospital of originalHospitalsRef.current) {
            const translatedName = await translateText(hospital.name, language);
            const translatedAddress = await translateText(hospital.address, language);
            console.log(`Translated: ${hospital.name} -> ${translatedName}`);
            
            translatedHospitals.push({
              ...hospital,
              name: translatedName,
              address: translatedAddress,
            });
            
            await new Promise(resolve => setTimeout(resolve, 200));
          }
          
          setHospitals(translatedHospitals);
          console.log('Hospitals translation completed');
        }
        
        if (originalRescuersRef.current.length > 0) {
          console.log('Translating rescuers to:', language);
          const translatedRescuers = [];
          
          for (const rescuer of originalRescuersRef.current) {
            const translatedName = await translateText(rescuer.name, language);
            const translatedExpertise = rescuer.expertise ? await translateText(rescuer.expertise, language) : '';
            const translatedAvailability = rescuer.availability ? await translateText(rescuer.availability, language) : '';
            
            translatedRescuers.push({
              ...rescuer,
              name: translatedName,
              expertise: translatedExpertise,
              availability: translatedAvailability,
            });
            
            await new Promise(resolve => setTimeout(resolve, 200));
          }
          
          setRescuers(translatedRescuers);
          console.log('Rescuers translation completed');
        }
      } catch (error) {
        console.error('Error translating data:', error);
        if (originalHospitalsRef.current.length > 0) {
          setHospitals(originalHospitalsRef.current);
        }
        if (originalRescuersRef.current.length > 0) {
          setRescuers(originalRescuersRef.current);
        }
      } finally {
        setTranslating(false);
      }
    };
    
    translateExistingData();
  }, [language]);

  useFocusEffect(
    React.useCallback(() => {
      slideAnim.setValue(-50);
      fadeAnim.setValue(0);
      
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
      
      if (activeTab === 'hospitals' && hospitals.length === 0) {
        fetchHospitals();
      } else if (activeTab === 'rescuers' && rescuers.length === 0) {
        fetchRescuers();
      }
    }, [activeTab])
  );

  useEffect(() => {
    initializeApp();
    
    return () => {
      if (locationSubscription.current) {
        locationSubscription.current.remove();
      }
    };
  }, []);

  const initializeApp = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status === 'granted') {
        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Highest,
        });
        startLocationUpdates(location.coords);
        fetchHospitals(false, location.coords);
      } else {
        setHospitals([]);
        setLoading(false);
        Alert.alert(
          'Location Permission Required',
          'To find nearby hospitals and rescuers, please enable location permissions in your device settings.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => Linking.openSettings() },
          ]
        );
      }
    } catch (error) {
      console.error('Error initializing app:', error);
      setHospitals([]);
      setLoading(false);
      Alert.alert('Error', 'Failed to initialize location services');
    }
  };

  const startLocationUpdates = async () => {
    try {
      const { status } = await Location.getForegroundPermissionsAsync();
      if (status !== 'granted') return;

      locationSubscription.current = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.Balanced,
          timeInterval: 60000,
          distanceInterval: 200,
        },
        (location) => {
          if (location && location.coords) {
            if (activeTab === 'hospitals' && !loading && !refreshing) {
              fetchHospitals(false, location.coords);
            }
          }
        }
      );
    } catch (error) {
      console.error('Error starting location updates:', error);
    }
  };

  const fetchHospitals = async (isRefresh = false, coords = null) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      let latitude, longitude;

      if (coords && coords.latitude && coords.longitude) {
        latitude = coords.latitude;
        longitude = coords.longitude;
      } else {
        const locationData = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Highest,
          timeout: 15000,
        });
        
        if (locationData && locationData.coords) {
          latitude = locationData.coords.latitude;
          longitude = locationData.coords.longitude;
        } else {
          throw new Error('No location data available');
        }
      }

      if (!latitude || !longitude || isNaN(latitude) || isNaN(longitude)) {
        throw new Error('Invalid coordinates received');
      }

     const response = await fetch(
  `${BASE_URL}/api/public/hospitals/nearby?lat=${latitude}&lon=${longitude}&radius=10&hasAntivenom=true`
);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const apiHospitals = await response.json();

      const calculateDistance = (lat1, lon1, lat2, lon2) => {
        const R = 6371;
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = 
          Math.sin(dLat/2) * Math.sin(dLat/2) +
          Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
          Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
      };

      let hospitalsWithDistance = apiHospitals
        .filter(h => h.latitude && h.longitude)
        .map((h, index) => {
          const distanceKm = calculateDistance(latitude, longitude, h.latitude, h.longitude);
          
          return {
            id: h.id || index + 1,
            name: h.name || '',
            address: h.address || '',
            distance: parseFloat(distanceKm.toFixed(1)),
            phone: h.contact || h.phone || '',
            emergency: h.has_antivenom || h.emergency || false,
            latitude: h.latitude,
            longitude: h.longitude,
            has_antivenom: h.has_antivenom || false,
          };
        })
        .filter(h => !isNaN(h.distance));

      hospitalsWithDistance.sort((a, b) => a.distance - b.distance);
      const closestHospitals = hospitalsWithDistance.slice(0, 5);
      
      // Store original data
      originalHospitalsRef.current = closestHospitals;
      
      console.log('Fetched hospitals:', closestHospitals.map(h => h.name));
      console.log('Current language:', language);
      
      // Translate if not English
      if (language !== 'english') {
        console.log('Starting hospital translation...');
        const translatedHospitals = [];
        
        // Translate one by one with delay
        for (const hospital of closestHospitals) {
          const translatedName = await translateText(hospital.name, language);
          const translatedAddress = await translateText(hospital.address, language);
          console.log(`${hospital.name} -> ${translatedName}`);
          
          translatedHospitals.push({
            ...hospital,
            name: translatedName,
            address: translatedAddress,
          });
          
          // Small delay between translations
          await new Promise(resolve => setTimeout(resolve, 200));
        }
        
        console.log('Translation completed:', translatedHospitals.map(h => h.name));
        setHospitals(translatedHospitals);
      } else {
        setHospitals(closestHospitals);
      }

    } catch (error) {
      console.error('Error in fetchHospitals:', error);
      setHospitals([]);
      Alert.alert(
        'Location Error',
        error.message || 'Unable to fetch location. Please ensure location services are enabled.',
        [{ text: 'OK' }]
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const fetchRescuers = async (isRefresh = false, coords = null) => {
  if (isRefresh) setRefreshing(true);
  else setLoading(true);

  try {
    let latitude, longitude;

    if (coords) {
      latitude = coords.latitude;
      longitude = coords.longitude;
    } else {
      const location = await Location.getCurrentPositionAsync({ 
        accuracy: Location.Accuracy.Highest 
      });
      latitude = location.coords.latitude;
      longitude = location.coords.longitude;
    }

    const response = await fetch(
      `${BASE_URL}/api/public/rescuers/nearby?lat=${latitude}&lon=${longitude}&radius=10000`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    let apiResponse = await response.json();

    // 🟢 FIX: unwrap rescuer object and include contact/address for UI
    let apiRescuers = apiResponse.map((item, index) => {
      const r = item.rescuer || item; // support responses that might not nest
      // Ensure phone is a string and try multiple keys
      const phoneRaw = r.contact ?? r.phone ?? r.mobile ?? '';
      const phone = phoneRaw !== null && phoneRaw !== undefined ? String(phoneRaw) : '';

      return {
        id: r.id || index + 1,
        name: r.name || '',
        latitude: r.latitude,
        longitude: r.longitude,
        available: r.available,
        phone,
        address: r.address || '',
        expertise: r.expertise || '',
        availability: (r.available === true) ? 'Yes' : (r.available === false ? 'No' : (r.availability || 'No')),
        distance: item.distance ? parseFloat(item.distance.toFixed(2)) : 0,
      };
    });

    // Debug: log first two rescuers to help troubleshoot missing phone
    if (apiRescuers && apiRescuers.length > 0) {
      console.log('apiRescuers sample:', apiRescuers.slice(0, 3));
    }

    apiRescuers.sort((a, b) => a.distance - b.distance);

    // Store original data
    originalRescuersRef.current = apiRescuers;

    // Translate if needed
    if (language !== 'english') {
      const translatedRescuers = [];
      for (const rescuer of apiRescuers) {
        const translatedName = await translateText(rescuer.name, language);
        translatedRescuers.push({
          ...rescuer,
          name: translatedName,
        });
        await new Promise(resolve => setTimeout(resolve, 200));
      }
      setRescuers(translatedRescuers);
    } else {
      setRescuers(apiRescuers);
    }

  } catch (error) {
    console.error('Error fetching rescuers:', error);
    Alert.alert('Error', 'Failed to fetch nearby rescuers');
    setRescuers([]);
  } finally {
    setLoading(false);
    setRefreshing(false);
  }
};


  const handleTabSwitch = (tab) => {
    setActiveTab(tab);
    if (tab === 'hospitals') {
      if (hospitals.length === 0) fetchHospitals();
    } else if (tab === 'rescuers') {
      if (rescuers.length === 0) fetchRescuers();
    }
  };

  const getRefreshFunction = () => {
    if (activeTab === 'hospitals') {
      return () => fetchHospitals(true);
    } else if (activeTab === 'rescuers') {
      return () => fetchRescuers(true);
    }
    return () => {};
  };

  const getRetryFunction = () => {
    if (activeTab === 'hospitals') {
      return () => fetchHospitals();
    } else if (activeTab === 'rescuers') {
      return () => fetchRescuers();
    }
    return () => {};
  };

  const handlePickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Please allow access to your photos to use snake identification.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.8,
      });

      if (result.cancelled) return;

      await uploadImageToML(result.uri);
    } catch (err) {
      console.error('Image pick error', err);
      Alert.alert('Error', 'Unable to pick image');
    }
  };

  const uploadImageToML = async (uri) => {
    try {
      setPredicting(true);
      setPrediction(null);
      setPredictionModalVisible(true);

      const filename = uri.split('/').pop();
      const match = /\.([0-9a-z]+)(?:[\?#]|$)/i.exec(filename);
      const ext = match ? match[1] : 'jpg';
      const mimeType = ext === 'png' ? 'image/png' : 'image/jpeg';

      const formData = new FormData();
      formData.append('file', {
        uri,
        name: filename || `image.${ext}`,
        type: mimeType,
      });

      const mlUrl = `http://localhost:9191/predict_snake`;

      const resp = await fetch(mlUrl, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          
        },
        body: formData,
      });

      if (!resp.ok) {
        const text = await resp.text();
        console.error('ML server error', resp.status, text);
        throw new Error('ML server error: ' + resp.status);
      }

      const json = await resp.json();
      console.log('ML prediction result:', json);
      setPrediction(json);
    } catch (err) {
      console.error('Upload to ML failed', err);
      Alert.alert('Error', 'Failed to identify snake. Please try again later.');
      setPrediction(null);
    } finally {
      setPredicting(false);
    }
  };

  const MenuModal = () => (
    <Modal
      animationType="slide"
      transparent={true}
      visible={menuVisible}
      onRequestClose={() => setMenuVisible(false)}
    >
      <View style={[tw.flex1, { backgroundColor: 'rgba(0,0,0,0.5)' }, tw.justifyEnd]}>
        <TouchableOpacity 
          style={[tw.absolute, tw.inset0]}
          activeOpacity={1}
          onPress={() => setMenuVisible(false)}
        />
        <View 
          style={[tw.bgWhite, tw.roundedT3xl, { maxHeight: '70%', paddingBottom: insets.bottom }]}
        >
          <View style={[tw.flexRow, tw.justifyBetween, tw.itemsCenter, tw.px6, tw.py6, tw.borderB, tw.borderGray200]}>
            <Text style={[tw.text2xl, tw.fontBold, tw.textGray900]}>
              {t('settings')}
            </Text>
            <TouchableOpacity 
              onPress={() => setMenuVisible(false)}
              style={[tw.w9, tw.h9, tw.bgGray100, tw.roundedFull, tw.itemsCenter, tw.justifyCenter]}
            >
              <Ionicons name="close" size={22} color="#666" />
            </TouchableOpacity>
          </View>
          
          <ScrollView style={[tw.px6, tw.py4]} showsVerticalScrollIndicator={false}>
            <TouchableOpacity 
              style={[tw.flexRow, tw.itemsCenter, tw.py5, tw.borderB, tw.borderGray100]}
              onPress={() => {
                setMenuVisible(false);
                navigation.navigate('AboutApp');
              }}
            >
              <View style={[tw.w11, tw.h11, { backgroundColor: colors.blue[100] }, tw.roundedFull, tw.itemsCenter, tw.justifyCenter, tw.mr4]}>
                <Ionicons name="information-circle-outline" size={24} color={colors.blue[600]} />
              </View>
              <View style={tw.flex1}>
                <Text style={[tw.textBase, tw.fontSemibold, tw.textGray900, tw.mb1]}>
                  {t('aboutApp')}
                </Text>
                <Text style={[tw.textSm, tw.textGray500]}>
                  {t('learnMore')}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
            </TouchableOpacity>

            <TouchableOpacity 
              style={[tw.flexRow, tw.itemsCenter, tw.py5, tw.borderB, tw.borderGray100]}
              onPress={() => {
                setMenuVisible(false);
                navigation.navigate('Language');
              }}
            >
              <View style={[tw.w11, tw.h11, tw.bgOrange100, tw.roundedFull, tw.itemsCenter, tw.justifyCenter, tw.mr4]}>
                <Ionicons name="globe-outline" size={24} color="#FF9500" />
              </View>
              <View style={tw.flex1}>
                <Text style={[tw.textBase, tw.fontSemibold, tw.textGray900, tw.mb1]}>
                  {t('language')}
                </Text>
                <Text style={[tw.textSm, tw.textGray500]}>
                  {language === 'english' ? 'English' : 
                   language === 'hindi' ? 'हिन्दी' : 'मराठी'}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
            </TouchableOpacity>

            <TouchableOpacity 
              style={[tw.flexRow, tw.itemsCenter, tw.py5, tw.borderB, tw.borderGray100]}
              onPress={() => {
                setMenuVisible(false);
                navigation.navigate('Feedback');
              }}
            >
              <View style={[tw.w11, tw.h11, tw.bgPurple100, tw.roundedFull, tw.itemsCenter, tw.justifyCenter, tw.mr4]}>
                <Ionicons name="chatbubble-outline" size={24} color="#5856D6" />
              </View>
              <View style={tw.flex1}>
                <Text style={[tw.textBase, tw.fontSemibold, tw.textGray900, tw.mb1]}>
                  {t('feedback')}
                </Text>
                <Text style={[tw.textSm, tw.textGray500]}>
                  {t('helpImprove')}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
            </TouchableOpacity>

            <View style={[{ height: 1 }, tw.bgGray200, tw.my4]} />

            <TouchableOpacity 
              style={[tw.flexRow, tw.itemsCenter, tw.py5]}
              onPress={() => {
                setMenuVisible(false);
                navigation.navigate('Login');
              }}
            >
              <View style={[tw.w11, tw.h11, tw.bgRed100, tw.roundedFull, tw.itemsCenter, tw.justifyCenter, tw.mr4]}>
                <Ionicons name="log-out-outline" size={24} color={colors.red[600]} />
              </View>
              <View style={tw.flex1}>
                <Text style={[tw.textBase, tw.fontSemibold, tw.textRed600, tw.mb1]}>
                  {t('logout')}
                </Text>
                <Text style={[tw.textSm, tw.textGray500]}>
                  {t('signOut')}
                </Text>
              </View>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView style={[tw.flex1, tw.bgBlue100]}>
      <StatusBar barStyle="dark-content" backgroundColor="#e0f2fe" />
      <LinearGradient 
        colors={['#e0f2fe', '#f8fafc', '#ffffff']} 
        style={tw.flex1}
      >
        {/* Header */}
        <SafeAreaView style={tw.bgTransparent}>
          <Animated.View 
            style={[
              tw.px6, tw.pt10, tw.pb6, tw.flexRow, tw.justifyBetween, tw.itemsStart, 
              { minHeight: 120, transform: [{ translateY: slideAnim }], opacity: fadeAnim }
            ]}
          > 
            <View style={[tw.flex1, tw.mr4, tw.maxW80]}> 
              <View style={[tw.itemsStart, tw.flexShrink]}>
                <View style={[tw.flexRow, tw.itemsCenter, tw.bgRed100, tw.px2, tw.py1, tw.roundedXl, tw.mt6, tw.mb1, { alignSelf: 'flex-start', maxWidth: '90%' }]}>
                  <Ionicons name="shield-checkmark" size={16} color="#FF3B30" />
                  <Text style={[tw.textXs, tw.fontBold, tw.textRed600, tw.ml1, { letterSpacing: 0.7 }, tw.flexShrink]}>
                    {t('emergency')}
                  </Text>
                </View>
                <Text style={[tw.text3xl, tw.fontBold, tw.textGray900, tw.mt6, tw.mb1, tw.flexShrink, { lineHeight: 36 }]}>
                  {t('appName')}
                </Text> 
                <Text style={[tw.textBase, tw.textGray600, tw.fontMedium, tw.flexShrink, tw.mt1]}>
                  {t('appSubtitle')}
                </Text> 
              </View>
            </View> 
            <View style={[tw.flexRow, tw.itemsCenter, tw.flexShrink0]}>
              
                <TouchableOpacity
                  onPress={() => setMenuVisible(true)}
                  style={[tw.w11, tw.h11, tw.bgIndigo600, tw.roundedFull, tw.itemsCenter, tw.justifyCenter, tw.mt6, tw.shadow]}
                  activeOpacity={0.7}
                >
                  <Ionicons name="settings-outline" size={24} color="#fff" />
                </TouchableOpacity>
            </View>
          </Animated.View>
        </SafeAreaView>

        {/* Content Area */}
        <ScrollView
          style={tw.flex1}
          contentContainerStyle={[
            { flexGrow: 1, paddingHorizontal: 24, paddingBottom: 60 + insets.bottom + 16 }
          ]}
          showsVerticalScrollIndicator={false}
          bounces={true}
          refreshControl={
            <RefreshControl 
              refreshing={refreshing} 
              onRefresh={getRefreshFunction()}
              tintColor="#667eea"
              colors={['#667eea']}
            />
          }
        >
          {loading || translating ? (
            <View style={[tw.itemsCenter, tw.justifyCenter, tw.py12, tw.minH200, tw.px6]}>
              <View style={tw.mb6}>
                <ActivityIndicator size="large" color="#667eea" />
              </View>
              <Text style={[tw.textXl, tw.fontSemibold, tw.textGray700, tw.textCenter, tw.mb2]}>
                {translating ? t('translating') || 'Translating...' : 
                 activeTab === 'hospitals' ? t('findingHospitals') : t('findingRescuers')}
              </Text>
              <Text style={[tw.textSm, tw.textGray500, tw.textCenter]}>
                {t('loadingSubtext')}
              </Text>
            </View>
          ) : (
            <>
              {activeTab === 'hospitals' && hospitals.length > 0 ? (
                <>
                  <View style={[tw.flexRow, tw.justifyBetween, tw.itemsCenter, tw.mb10, tw.mt2, tw.px2]}>
                    <Text style={[tw.text2xl, tw.fontBold, tw.textGray900]}>
                      {t('nearbyHospitals')}
                    </Text>
                    <Text style={[tw.textSm, tw.textGray500, tw.fontMedium]}>
                      {hospitals.length} {t('found')}
                    </Text>
                  </View>
                  {hospitals.map((hospital, index) => (
                    <HospitalCard key={hospital.id ?? index} hospital={hospital} index={index} />
                  ))}
                </>
              ) : activeTab === 'rescuers' && rescuers.length > 0 ? (
                <>
                  <View style={[tw.flexRow, tw.justifyBetween, tw.itemsCenter, tw.mb10, tw.mt2, tw.px2]}>
                    <Text style={[tw.text2xl, tw.fontBold, tw.textGray900]}>
                      {t('nearbyRescuers')}
                    </Text>
                    <Text style={[tw.textSm, tw.textGray500, tw.fontMedium]}>
                      {rescuers.length} {t('found')}
                    </Text>
                  </View>
                  {rescuers.map((rescuer, index) => (
                    <RescuerCard key={rescuer.id ?? index} rescuer={rescuer} index={index} />
                  ))}
                </>
              ) : (
                <View style={[tw.itemsCenter, tw.justifyCenter, tw.py12, tw.px8, tw.minH200]}>
                  <View style={[tw.mb6, tw.opacity60]}>
                    <Ionicons 
                      name={activeTab === 'hospitals' ? "medical-outline" : "people-outline"} 
                      size={64} 
                      color={colors.gray[400]} 
                    />
                  </View>
                  <Text style={[tw.textXl, tw.fontSemibold, tw.textGray700, tw.mb3, tw.textCenter]}>
                    {activeTab === 'hospitals' ? t('noHospitals') : t('noRescuers')}
                  </Text>
                  <Text style={[tw.textBase, tw.textGray500, tw.textCenter, tw.leadingNormal, tw.mb8]}>
                    {activeTab === 'hospitals' 
                      ? t('hospitalsNotFound')
                      : t('rescuersNotFound')
                    }
                  </Text>
                  <TouchableOpacity 
                    onPress={getRetryFunction()} 
                    style={[tw.flexRow, tw.itemsCenter, tw.bgWhite, tw.px6, tw.py4, tw.rounded3xl, tw.shadowMd, { minHeight: 50, gap: 8 }]}
                    activeOpacity={0.8}
                  >
                    <Ionicons name="refresh" size={16} color="#667eea" />
                    <Text style={[tw.textSm, tw.fontSemibold, tw.textIndigo600]}>
                      {t('tryAgain')}
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </>
          )}
        </ScrollView>

        <MenuModal />
        {/* Prediction Result Modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={predictionModalVisible}
          onRequestClose={() => setPredictionModalVisible(false)}
        >
          <View style={[tw.flex1, { backgroundColor: 'rgba(0,0,0,0.5)' }, tw.justifyCenter]}>
            <TouchableOpacity style={[tw.absolute, tw.inset0]} activeOpacity={1} onPress={() => setPredictionModalVisible(false)} />
            <View style={[tw.bgWhite, tw.rounded2xl, { marginHorizontal: 24, padding: 18 }] }>
              <View style={[tw.flexRow, tw.justifyBetween, tw.itemsCenter, tw.mb4]}>
                <Text style={[tw.text2xl, tw.fontBold]}>Snake Identification</Text>
                <TouchableOpacity onPress={() => setPredictionModalVisible(false)} style={[tw.w9, tw.h9, tw.bgGray100, tw.roundedFull, tw.itemsCenter, tw.justifyCenter]}>
                  <Ionicons name="close" size={20} color="#666" />
                </TouchableOpacity>
              </View>
              {predicting ? (
                <View style={[tw.itemsCenter, tw.py6]}>
                  <ActivityIndicator size="large" color={colors.blue[600]} />
                  <Text style={[tw.textBase, tw.textGray600, tw.mt3]}>Analyzing image...</Text>
                </View>
              ) : prediction ? (
                <View>
                  <Text style={[tw.textLg, tw.fontBold]}>{prediction.class || 'Unknown'}</Text>
                  <Text style={[tw.textSm, tw.textGray500, tw.mb2]}>Confidence: {(prediction.confidence || 0).toFixed(2)}</Text>
                  <Text style={[tw.textBase, tw.textGray700]}>Venom status: {prediction.venom_status || 'Unknown'}</Text>
                  {prediction.message ? (
                    <Text style={[tw.textSm, tw.textGray500, tw.mt3]}>{prediction.message}</Text>
                  ) : null}
                </View>
              ) : (
                <Text style={[tw.textBase, tw.textGray700]}>No prediction available.</Text>
              )}
            </View>
          </View>
        </Modal>
      </LinearGradient>
    
      {/* Bottom Navigation */}
      <View 
        style={[
          tw.absolute, tw.bottom0, tw.left0, tw.right0, tw.bgWhite, 
          tw.borderT, tw.borderGray200, tw.shadow2xl,
          { paddingBottom: insets.bottom }
        ]}
      >
        <View style={[tw.h16, tw.flexRow, tw.itemsCenter, { justifyContent: 'space-around' }, tw.px2]}>
          <TouchableOpacity 
            style={[tw.flex1, tw.itemsCenter, tw.justifyCenter, tw.hFull, { position: 'relative' }]}
            activeOpacity={0.7}
            onPress={() => handleTabSwitch('hospitals')}
          >
            {activeTab === 'hospitals' && (
              <View style={[tw.absolute, tw.top0, tw.w8, tw.h1, tw.bgIndigo600, tw.roundedTFull]} />
            )}
            <View style={{ marginBottom: 2 }}>
              <Ionicons 
                name="home" 
                size={22} 
                color={activeTab === 'hospitals' ? '#667eea' : '#9ca3af'} 
              />
            </View>
            <Text 
              style={[
                tw.textXs, tw.fontMedium,
                activeTab === 'hospitals' ? tw.textIndigo600 : tw.textGray500
              ]}
            >
              {t('home')}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[tw.flex1, tw.itemsCenter, tw.justifyCenter, tw.hFull, { position: 'relative' }]}
            onPress={() => handleTabSwitch('rescuers')}
            activeOpacity={0.7}
          >
            {activeTab === 'rescuers' && (
              <View style={[tw.absolute, tw.top0, tw.w8, tw.h1, tw.bgIndigo600, tw.roundedTFull]} />
            )}
            <View style={{ marginBottom: 2 }}>
              <Ionicons 
                name="people-outline" 
                size={22} 
                color={activeTab === 'rescuers' ? '#667eea' : '#9ca3af'} 
              />
            </View>
            <Text 
              style={[
                tw.textXs, tw.fontMedium,
                activeTab === 'rescuers' ? tw.textIndigo600 : tw.textGray500
              ]}
            >
              {t('rescuer')}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[tw.flex1, tw.itemsCenter, tw.justifyCenter, tw.hFull]}
            onPress={() => navigation.navigate('SnakeIdentification')}
            activeOpacity={0.7}
          >
            <View style={{ marginBottom: 2 }}>
              <Ionicons name="camera-outline" size={22} color="#9ca3af" />
            </View>
            <Text style={[tw.textXs, tw.fontMedium, tw.textGray500]}>
              {t('snakeId')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[tw.flex1, tw.itemsCenter, tw.justifyCenter, tw.hFull]}
            onPress={() => navigation.navigate('FirstAid')}
            activeOpacity={0.7}
          >
            <View style={{ marginBottom: 2 }}>
              <Ionicons name="medical-outline" size={22} color="#9ca3af" />
            </View>
            <Text style={[tw.textXs, tw.fontMedium, tw.textGray500]}>
              {t('firstAid')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Home;