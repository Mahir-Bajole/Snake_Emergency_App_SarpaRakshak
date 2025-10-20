import React, { useState, useEffect, useRef } from 'react';
import { StatusBar } from 'expo-status-bar';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  Alert,
  Image,
  Dimensions,
  SafeAreaView,
  ScrollView,
  Animated,
  TextInput
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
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

const SnakeIdentification = () => {
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraRef, setCameraRef] = useState(null);
  const [facing, setFacing] = useState('back');
  const [flash, setFlash] = useState('off');
  const [zoom, setZoom] = useState(0);
  const [capturedImage, setCapturedImage] = useState(null);
  const [showCamera, setShowCamera] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [description, setDescription] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);
  
  const slideAnim = useRef(new Animated.Value(-50)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    (async () => {
      await MediaLibrary.requestPermissionsAsync();
    })();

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
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const takePicture = async () => {
    if (cameraRef) {
      try {
        const photo = await cameraRef.takePictureAsync({
          quality: 0.9,
          base64: false,
        });
        
        setCapturedImage(photo.uri);
        setShowCamera(false);
        
        await MediaLibrary.saveToLibraryAsync(photo.uri);
        
      } catch (error) {
        Alert.alert('Error', 'Failed to take picture');
        console.error(error);
      }
    }
  };

  const pickImageFromGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.9,
      });

      if (!result.canceled) {
        setCapturedImage(result.assets[0].uri);
        setShowCamera(false);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image from gallery');
    }
  };

  const toggleFlash = () => {
    setFlash(flash === 'off' ? 'on' : 'off');
  };

  const handleZoom = (direction) => {
    if (direction === 'in' && zoom < 0.9) {
      setZoom(Math.min(zoom + 0.1, 0.9));
    } else if (direction === 'out' && zoom > 0) {
      setZoom(Math.max(zoom - 0.1, 0));
    }
  };

  const retakePhoto = () => {
    setCapturedImage(null);
    setShowCamera(true);
    setIsAnalyzing(false);
    setDescription('');
    setAnalysisResult(null);
  };

  const identifySnake = async () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis with more detailed results
    setTimeout(() => {
      const mockResults = [
        {
          species: 'Indian Cobra (Naja naja)',
          confidence: 92,
          dangerLevel: 'Highly Venomous',
          dangerColor: colors.danger[500],
          characteristics: ['Hood when threatened', 'Black and white pattern', '4-6 feet long'],
          habitat: 'Found throughout Indian subcontinent',
          firstAid: 'Seek immediate medical attention. Do not attempt to catch or kill the snake.',
          medicalAdvice: 'Anti-venom required immediately'
        },
        {
          species: 'Russell\'s Viper (Daboia russelii)',
          confidence: 87,
          dangerLevel: 'Highly Venomous',
          dangerColor: colors.danger[500],
          characteristics: ['Diamond-shaped patterns', 'Thick body', '3-5 feet long'],
          habitat: 'Grasslands and agricultural areas',
          firstAid: 'Keep victim calm and still. Remove jewelry. Get to hospital immediately.',
          medicalAdvice: 'Anti-venom treatment essential'
        },
        {
          species: 'Indian Rock Python (Python molurus)',
          confidence: 89,
          dangerLevel: 'Non-venomous',
          dangerColor: colors.success[500],
          characteristics: ['Large constrictor', 'Beautiful patterns', 'Can grow up to 20 feet'],
          habitat: 'Rocky areas and forests',
          firstAid: 'Generally harmless to humans unless threatened',
          medicalAdvice: 'Clean any bite wounds and monitor for infection'
        }
      ];
      
      const randomResult = mockResults[Math.floor(Math.random() * mockResults.length)];
      setAnalysisResult(randomResult);
      setIsAnalyzing(false);
    }, 3500);
  };

  if (!permission) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <LinearGradient colors={[colors.primary[100], colors.neutral[50]]} style={styles.gradientContainer}>
          <View style={styles.loadingContent}>
            <MaterialIcons name="camera" size={80} color={colors.accent[500]} />
            <Text style={styles.loadingText}>Loading Snake Detector...</Text>
          </View>
        </LinearGradient>
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.container}>
        <LinearGradient colors={[colors.primary[100], colors.neutral[50]]} style={styles.gradientContainer}>
          <View style={styles.permissionContent}>
            <View style={styles.permissionIconContainer}>
              <MaterialIcons name="camera-alt" size={100} color={colors.accent[500]} />
            </View>
            <Text style={styles.permissionTitle}>Camera Access Required</Text>
            <Text style={styles.permissionSubtitle}>
              We need camera access to help you identify snakes safely and accurately using AI-powered recognition
            </Text>
            <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
              <Text style={styles.permissionButtonText}>Enable Camera Access</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </SafeAreaView>
    );
  }

  if (!showCamera && capturedImage && analysisResult) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" backgroundColor={colors.primary[100]} />
        <LinearGradient colors={[colors.primary[100], colors.neutral[50]]} style={styles.gradientContainer}>
          
          
          <Animated.View style={[
            { 
              transform: [{ translateY: slideAnim }],
              opacity: fadeAnim 
            }
          ]}>
            <LinearGradient 
              colors={[colors.accent[500], colors.accent[700]]} 
              start={{ x: 0, y: 0 }} 
              end={{ x: 1, y: 1 }}
              style={styles.analysisHeader}
            >
              <View style={styles.placeholder} />
              <View style={styles.titleContainer}>
                <MaterialIcons name="analytics" size={28} color={colors.white} />
                <Text style={styles.analysisTitle}>Snake Analysis Results</Text>
              </View>
              <TouchableOpacity style={styles.backButton} onPress={retakePhoto}>
                <Ionicons name="arrow-back" size={24} color={colors.white} />
              </TouchableOpacity>
            </LinearGradient>
          </Animated.View>

          <ScrollView 
            style={styles.analysisScrollView} 
            contentContainerStyle={styles.analysisContent}
            showsVerticalScrollIndicator={false}
          >
            
            <Animated.View style={[
              styles.modernImageFrame,
              { 
                transform: [{ scale: scaleAnim }],
                opacity: fadeAnim 
              }
            ]}>
              <View style={styles.imageContainer}>
                <Image source={{ uri: capturedImage }} style={styles.analysisImage} />
                
                
                <View style={styles.resultsOverlay}>
                  <View style={[styles.dangerBadge, { backgroundColor: analysisResult.dangerColor }]}>
                    <Ionicons 
                      name={analysisResult.dangerLevel.includes('Non-venomous') ? "shield-checkmark" : "warning"} 
                      size={16} 
                      color={colors.white} 
                    />
                    <Text style={styles.dangerBadgeText}>{analysisResult.dangerLevel}</Text>
                  </View>
                  
                  <View style={styles.confidenceIndicator}>
                    <Text style={styles.confidenceText}>{analysisResult.confidence}% Confidence</Text>
                  </View>
                </View>
                
                
                <View style={[styles.cornerDecor, styles.topLeftCorner]} />
                <View style={[styles.cornerDecor, styles.topRightCorner]} />
                <View style={[styles.cornerDecor, styles.bottomLeftCorner]} />
                <View style={[styles.cornerDecor, styles.bottomRightCorner]} />
              </View>
            </Animated.View>

            
            <View style={styles.speciesCard}>
              <View style={styles.speciesHeader}>
                <MaterialIcons name="pets" size={28} color={colors.accent[500]} />
                <View style={styles.speciesInfo}>
                  <Text style={styles.speciesName}>{analysisResult.species}</Text>
                  <Text style={styles.speciesSubtitle}>Identified Species</Text>
                </View>
              </View>
            </View>

            
            <View style={styles.infoCard}>
              <View style={styles.cardHeader}>
                <MaterialIcons name="visibility" size={24} color={colors.primary[600]} />
                <Text style={styles.cardTitle}>Key Characteristics</Text>
              </View>
              <View style={styles.characteristicsList}>
                {analysisResult.characteristics.map((char, index) => (
                  <View key={index} style={styles.characteristicItem}>
                    <View style={styles.characteristicBullet} />
                    <Text style={styles.characteristicText}>{char}</Text>
                  </View>
                ))}
              </View>
            </View>

            
            <View style={styles.infoCard}>
              <View style={styles.cardHeader}>
                <MaterialIcons name="terrain" size={24} color={colors.success[600]} />
                <Text style={styles.cardTitle}>Habitat</Text>
              </View>
              <Text style={styles.cardContent}>{analysisResult.habitat}</Text>
            </View>

            
            <View style={[styles.infoCard, styles.emergencyCard]}>
              <View style={styles.cardHeader}>
                <MaterialIcons name="local-hospital" size={24} color={colors.danger[600]} />
                <Text style={[styles.cardTitle, styles.emergencyCardTitle]}>First Aid</Text>
              </View>
              <Text style={[styles.cardContent, styles.emergencyText]}>{analysisResult.firstAid}</Text>
              <Text style={[styles.cardContent, styles.medicalAdvice]}>{analysisResult.medicalAdvice}</Text>
            </View>

            
            {description ? (
              <View style={styles.infoCard}>
                <View style={styles.cardHeader}>
                  <MaterialIcons name="note" size={24} color={colors.warning[600]} />
                  <Text style={styles.cardTitle}>Your Description</Text>
                </View>
                <Text style={styles.cardContent}>{description}</Text>
              </View>
            ) : null}

            
            <View style={styles.actionButtonsContainer}>
              <TouchableOpacity 
                style={[styles.actionButton, styles.retakeButton]} 
                onPress={retakePhoto}
                activeOpacity={0.8}
              >
                <Ionicons name="camera" size={20} color={colors.white} />
                <Text style={styles.actionButtonText}>New Analysis</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.actionButton, styles.emergencyButton]}
                onPress={() => Alert.alert('Emergency', 'Calling emergency services...')}
                activeOpacity={0.8}
              >
                <MaterialIcons name="emergency" size={20} color={colors.white} />
                <Text style={styles.actionButtonText}>Emergency</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </LinearGradient>
      </SafeAreaView>
    );
  }

  if (!showCamera && capturedImage) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" backgroundColor={colors.primary[100]} />
        <LinearGradient colors={[colors.primary[100], colors.neutral[50]]} style={styles.gradientContainer}>
          
          
          <Animated.View style={[
            { 
              transform: [{ translateY: slideAnim }],
              opacity: fadeAnim 
            }
          ]}>
            <LinearGradient 
              colors={[colors.accent[500], colors.accent[700]]} 
              start={{ x: 0, y: 0 }} 
              end={{ x: 1, y: 1 }}
              style={styles.analysisHeader}
            >
              <View style={styles.placeholder} />
              <View style={styles.titleContainer}>
                <MaterialIcons name="camera-enhance" size={28} color={colors.white} />
                <Text style={styles.analysisTitle}>Snake Analysis</Text>
              </View>
              <TouchableOpacity style={styles.backButton} onPress={retakePhoto}>
                <Ionicons name="arrow-back" size={24} color={colors.white} />
              </TouchableOpacity>
            </LinearGradient>
          </Animated.View>

          <ScrollView 
            style={styles.analysisScrollView} 
            contentContainerStyle={styles.analysisContent}
            showsVerticalScrollIndicator={false}
          >
            
            <Animated.View style={[
              styles.modernImageFrame,
              { 
                transform: [{ scale: scaleAnim }],
                opacity: fadeAnim 
              }
            ]}>
              <View style={styles.imageContainer}>
                <Image source={{ uri: capturedImage }} style={styles.analysisImage} />
                
                
                {isAnalyzing && (
                  <View style={styles.scanningOverlay}>
                    <View style={styles.scanningAnimation}>
                      <View style={styles.scanLine} />
                      <View style={styles.scanLine} />
                      <View style={styles.scanLine} />
                    </View>
                    <Text style={styles.scanningText}>Analyzing Snake...</Text>
                    <Text style={styles.scanningSubtext}>AI processing in progress</Text>
                  </View>
                )}
                
                
                <View style={[styles.cornerDecor, styles.topLeftCorner]} />
                <View style={[styles.cornerDecor, styles.topRightCorner]} />
                <View style={[styles.cornerDecor, styles.bottomLeftCorner]} />
                <View style={[styles.cornerDecor, styles.bottomRightCorner]} />
              </View>
            </Animated.View>

            
            <View style={styles.descriptionSection}>
              <View style={styles.descriptionHeader}>
                <MaterialIcons name="note-add" size={24} color={colors.accent[500]} />
                <Text style={styles.descriptionTitle}>Add Description (Optional)</Text>
              </View>
              <Text style={styles.descriptionSubtitle}>
                Describe the encounter to improve detection accuracy
              </Text>
              
              <View style={styles.descriptionInputContainer}>
                <TextInput
                  style={styles.descriptionInput}
                  placeholder="e.g., Found in garden, appeared aggressive, was coiled up..."
                  placeholderTextColor={colors.neutral[400]}
                  value={description}
                  onChangeText={setDescription}
                  multiline
                  maxLength={200}
                  textAlignVertical="top"
                />
                <Text style={styles.descriptionCharCount}>
                  {description.length}/200 characters
                </Text>
              </View>
            </View>

            
            <View style={styles.actionButtonsContainer}>
              <TouchableOpacity 
                style={[styles.actionButton, styles.retakeButton]} 
                onPress={retakePhoto}
                disabled={isAnalyzing}
                activeOpacity={0.8}
              >
                <Ionicons name="camera" size={20} color={colors.white} />
                <Text style={styles.actionButtonText}>Retake Photo</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[
                  styles.actionButton, 
                  styles.identifyButton,
                  isAnalyzing && styles.analyzingButton
                ]} 
                onPress={identifySnake}
                disabled={isAnalyzing}
                activeOpacity={0.8}
              >
                {isAnalyzing ? (
                  <>
                    <MaterialIcons name="hourglass-empty" size={20} color={colors.white} />
                    <Text style={styles.actionButtonText}>Analyzing...</Text>
                  </>
                ) : (
                  <>
                    <MaterialIcons name="search" size={20} color={colors.white} />
                    <Text style={styles.actionButtonText}>Identify Snake</Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          </ScrollView>
        </LinearGradient>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.cameraContainer}>
        <CameraView
          style={styles.camera}
          facing={facing}
          flash={flash}
          zoom={zoom}
          ref={setCameraRef}
        >
          <View style={styles.cameraOverlay}>
            
            <Animated.View style={[
              styles.cameraHeader,
              { 
                transform: [{ translateY: slideAnim }],
                opacity: fadeAnim 
              }
            ]}>
              <View style={styles.headerBadge}>
                <MaterialIcons name="camera" size={20} color={colors.accent[500]} />
                <Text style={styles.headerText}>Snake Detector AI</Text>
              </View>
            </Animated.View>

            
            <Animated.View style={[
              styles.focusFrame,
              { opacity: fadeAnim }
            ]}>
              <View style={styles.focusArea}>
                <Text style={styles.focusText}>Position snake in frame for best results</Text>
              </View>
              
              
              <View style={[styles.focusCorner, styles.topLeftFocus]} />
              <View style={[styles.focusCorner, styles.topRightFocus]} />
              <View style={[styles.focusCorner, styles.bottomLeftFocus]} />
              <View style={[styles.focusCorner, styles.bottomRightFocus]} />
            </Animated.View>

            
            <Animated.View style={[
              styles.sideControls,
              { opacity: fadeAnim }
            ]}>
              <TouchableOpacity
                style={[styles.sideButton, flash === 'on' && styles.activeButton]}
                onPress={toggleFlash}
                activeOpacity={0.8}
              >
                <Ionicons 
                  name={flash === 'off' ? "flash-off" : "flash"} 
                  size={22} 
                  color={colors.white} 
                />
              </TouchableOpacity>

              <View style={styles.zoomContainer}>
                <TouchableOpacity style={styles.zoomBtn} onPress={() => handleZoom('in')}>
                  <Ionicons name="add" size={16} color={colors.white} />
                </TouchableOpacity>
                <Text style={styles.zoomIndicator}>{(zoom * 10 + 1).toFixed(1)}x</Text>
                <TouchableOpacity style={styles.zoomBtn} onPress={() => handleZoom('out')}>
                  <Ionicons name="remove" size={16} color={colors.white} />
                </TouchableOpacity>
              </View>
            </Animated.View>

            
            <Animated.View style={[
              styles.bottomControls,
              { opacity: fadeAnim }
            ]}>
              <TouchableOpacity 
                style={styles.bottomButton} 
                onPress={pickImageFromGallery}
                activeOpacity={0.8}
              >
                <MaterialIcons name="photo-library" size={28} color={colors.white} />
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.captureButton} 
                onPress={takePicture}
                activeOpacity={0.9}
              >
                <View style={styles.captureRing}>
                  <View style={styles.captureCenter} />
                </View>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.bottomButton}
                onPress={() => setFacing(facing === 'back' ? 'front' : 'back')}
                activeOpacity={0.8}
              >
                <MaterialIcons name="flip-camera-ios" size={28} color={colors.white} />
              </TouchableOpacity>
            </Animated.View>
          </View>
        </CameraView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary[100],
  },
  gradientContainer: {
    flex: 1,
  },
  
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.primary[100],
  },
  loadingContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  loadingText: {
    ...typography.h3,
    color: colors.neutral[700],
    marginTop: spacing.lg,
    textAlign: 'center',
  },
  
  permissionContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  permissionIconContainer: {
    marginBottom: spacing.xl,
    opacity: 0.8,
  },
  permissionTitle: {
    ...typography.h1,
    color: colors.neutral[900],
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  permissionSubtitle: {
    ...typography.body1,
    color: colors.neutral[600],
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: spacing.xl,
  },
  permissionButton: {
    backgroundColor: colors.accent[500],
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: 25,
    ...shadows.md,
  },
  permissionButtonText: {
    ...typography.button,
    color: colors.white,
    textAlign: 'center',
  },
  
  cameraContainer: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  cameraOverlay: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  cameraHeader: {
    paddingTop: spacing.xl,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
  headerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.8)',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 25,
    ...shadows.lg,
  },
  headerText: {
    ...typography.body1,
    color: colors.white,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
  focusFrame: {
    position: 'absolute',
    top: '30%',
    left: '12%',
    right: '12%',
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  focusArea: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    borderWidth: 2,
    borderColor: 'rgba(102, 126, 234, 0.8)',
    borderStyle: 'dashed',
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  focusText: {
    ...typography.body1,
    color: colors.white,
    textAlign: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 15,
    fontWeight: '500',
  },
  focusCorner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: colors.accent[500],
    borderWidth: 4,
  },
  topLeftFocus: {
    top: -3,
    left: -3,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    borderTopLeftRadius: 10,
  },
  topRightFocus: {
    top: -3,
    right: -3,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
    borderTopRightRadius: 10,
  },
  bottomLeftFocus: {
    bottom: -3,
    left: -3,
    borderRightWidth: 0,
    borderTopWidth: 0,
    borderBottomLeftRadius: 10,
  },
  bottomRightFocus: {
    bottom: -3,
    right: -3,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderBottomRightRadius: 10,
  },
  sideControls: {
    position: 'absolute',
    right: spacing.lg,
    top: '35%',
    alignItems: 'center',
  },
  sideButton: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
    ...shadows.md,
  },
  activeButton: {
    backgroundColor: 'rgba(102, 126, 234, 0.9)',
  },
  zoomContainer: {
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 25,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
    ...shadows.md,
  },
  zoomBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: spacing.xs,
  },
  zoomIndicator: {
    ...typography.caption,
    color: colors.white,
    fontWeight: 'bold',
    marginVertical: spacing.xs,
  },
  bottomControls: {
    position: 'absolute',
    bottom: spacing.xxxl,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: spacing.xl,
  },
  bottomButton: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.lg,
  },
  captureButton: {
    width: 95,
    height: 95,
    borderRadius: 47.5,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.xl,
  },
  captureRing: {
    width: 85,
    height: 85,
    borderRadius: 42.5,
    borderWidth: 4,
    borderColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  captureCenter: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: colors.white,
  },
  
  analysisHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    marginTop: spacing.sm,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    ...shadows.lg,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  analysisTitle: {
    ...typography.h3,
    color: colors.white,
    fontWeight: '700',
    marginLeft: spacing.sm,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  placeholder: {
    width: 44,
  },
  analysisScrollView: {
    flex: 1,
  },
  analysisContent: {
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.lg,
  },
  modernImageFrame: {
    marginBottom: spacing.md,
  },
  imageContainer: {
    position: 'relative',
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: colors.white,
    ...shadows.xl,
  },
  analysisImage: {
    width: '100%',
    height: 220,
    resizeMode: 'cover',
  },
  scanningOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanningAnimation: {
    position: 'absolute',
    top: '20%',
    left: 0,
    right: 0,
    height: 4,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  scanLine: {
    width: '25%',
    height: 2,
    backgroundColor: colors.accent[500],
    opacity: 0.8,
  },
  scanningText: {
    ...typography.h3,
    color: colors.white,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  scanningSubtext: {
    ...typography.body2,
    color: colors.neutral[300],
  },
  resultsOverlay: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    right: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  dangerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
  },
  dangerBadgeText: {
    ...typography.caption,
    color: colors.white,
    fontWeight: '700',
    marginLeft: spacing.xs,
  },
  confidenceIndicator: {
    backgroundColor: 'rgba(0,0,0,0.8)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
  },
  confidenceText: {
    ...typography.caption,
    color: colors.white,
    fontWeight: '600',
  },
  cornerDecor: {
    position: 'absolute',
    width: 35,
    height: 35,
    borderColor: colors.accent[500],
    borderWidth: 3,
  },
  topLeftCorner: {
    top: spacing.md,
    left: spacing.md,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    borderTopLeftRadius: 8,
  },
  topRightCorner: {
    top: spacing.md,
    right: spacing.md,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
    borderTopRightRadius: 8,
  },
  bottomLeftCorner: {
    bottom: spacing.md,
    left: spacing.md,
    borderRightWidth: 0,
    borderTopWidth: 0,
    borderBottomLeftRadius: 8,
  },
  bottomRightCorner: {
    bottom: spacing.md,
    right: spacing.md,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderBottomRightRadius: 8,
  },
  
  descriptionSection: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: spacing.md,
    marginVertical: spacing.sm,
    ...shadows.md,
  },
  descriptionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  descriptionTitle: {
    ...typography.h3,
    color: colors.neutral[900],
    marginLeft: spacing.sm,
    fontSize: 18,
  },
  descriptionSubtitle: {
    ...typography.body2,
    color: colors.neutral[500],
    marginBottom: spacing.md,
    lineHeight: 20,
  },
  descriptionInputContainer: {
    position: 'relative',
  },
  descriptionInput: {
    borderWidth: 1,
    borderColor: colors.neutral[300],
    borderRadius: 12,
    padding: spacing.sm,
    minHeight: 60,
    ...typography.body1,
    color: colors.neutral[900],
    backgroundColor: colors.neutral[50],
    fontSize: 14,
  },
  descriptionCharCount: {
    ...typography.caption,
    color: colors.neutral[400],
    textAlign: 'right',
    marginTop: spacing.xs,
  },
  
  speciesCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.md,
  },
  speciesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  speciesInfo: {
    marginLeft: spacing.md,
    flex: 1,
  },
  speciesName: {
    ...typography.h2,
    color: colors.neutral[900],
    marginBottom: spacing.xs,
  },
  speciesSubtitle: {
    ...typography.body2,
    color: colors.neutral[500],
  },
  
  infoCardsContainer: {
    marginBottom: spacing.xl,
  },
  infoCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  emergencyCard: {
    borderLeftWidth: 4,
    borderLeftColor: colors.danger[500],
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  cardTitle: {
    ...typography.h3,
    color: colors.neutral[900],
    marginLeft: spacing.sm,
    fontSize: 18,
  },
  emergencyCardTitle: {
    color: colors.danger[600],
  },
  cardContent: {
    ...typography.body1,
    color: colors.neutral[600],
    lineHeight: 22,
  },
  emergencyText: {
    color: colors.danger[700],
    fontWeight: '500',
    marginBottom: spacing.sm,
  },
  medicalAdvice: {
    color: colors.danger[800],
    fontWeight: '700',
    fontSize: 15,
  },
  
  characteristicsList: {
    marginTop: spacing.xs,
  },
  characteristicItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  characteristicBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary[600],
    marginRight: spacing.sm,
  },
  characteristicText: {
    ...typography.body1,
    color: colors.neutral[700],
    flex: 1,
  },
  
  actionButtonsContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    borderRadius: 12,
    ...shadows.md,
  },
  retakeButton: {
    backgroundColor: colors.neutral[600],
  },
  identifyButton: {
    backgroundColor: colors.success[500],
  },
  emergencyButton: {
    backgroundColor: colors.danger[500],
  },
  analyzingButton: {
    backgroundColor: colors.accent[500],
  },
  actionButtonText: {
    ...typography.button,
    color: colors.white,
    marginLeft: spacing.sm,
  },
});

// Export both default and named
export default SnakeIdentification;
export { SnakeIdentification };