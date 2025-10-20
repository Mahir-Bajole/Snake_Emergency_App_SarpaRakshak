import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return {
    language: context.language,
    t: typeof context.t === 'function' ? context.t : () => '',
    changeLanguage: typeof context.changeLanguage === 'function' ? context.changeLanguage : () => {},
  };
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('english');

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const savedLanguage = await AsyncStorage.getItem('appLanguage');
        if (savedLanguage) {
          setLanguage(savedLanguage);
        }
      } catch (error) {
        console.error('Error loading language:', error);
      }
    };
    
    loadLanguage();
  }, []);

  const changeLanguage = async (newLanguage) => {
    try {
      setLanguage(newLanguage);
      await AsyncStorage.setItem('appLanguage', newLanguage);
    } catch (error) {
      console.error('Error saving language:', error);
    }
  };

  const translations = {
    english: {
      appTagline: 'Your Emergency Snake Rescue Companion',
      version: 'Version 1.0.0',
      whatWeDo: 'What We Do',
      aboutDescription: 'SARPARAKSHAK is your comprehensive emergency companion designed to handle snake encounters safely and efficiently. We connect you with nearby hospitals, certified snake rescuers, and provide instant snake identification using advanced AI technology. Our mission is to save lives by bridging the gap between emergency situations and professional help.',
      keyFeatures: 'Key Features',
      feature1Title: 'Nearby Hospitals',
      feature1Desc: 'Find emergency hospitals and medical centers near your location with real-time distance and contact information.',
      feature2Title: 'Snake Rescuers',
      feature2Desc: 'Connect with certified snake rescuers and wildlife experts who can safely handle snake encounters.',
      feature3Title: 'Snake Identification',
      feature3Desc: 'Identify snake species using AI-powered image recognition or detailed description matching.',
      feature4Title: 'GPS Navigation',
      feature4Desc: 'Get turn-by-turn directions to hospitals and rescuer locations using integrated maps.',
      feature5Title: 'Emergency Contacts',
      feature5Desc: 'Quick access to emergency helplines and one-tap calling for urgent situations.',
      feature6Title: '24/7 Availability',
      feature6Desc: 'Round-the-clock access to emergency services and real-time rescue coordination.',
      ourImpact: 'Our Impact',
      stat1Label: 'Hospitals Listed',
      stat2Label: 'Certified Rescuers',
      stat3Label: 'Species Accuracy',
      stat4Label: 'Support Available',
      getInTouch: 'Get in Touch',
      supportEmail: 'support@sarparakshak.com',
      supportPhone: '+91 123 456 7890',
      footerText: 'Made with ❤️ for safer communities\n© 2024 SARPARAKSHAK. All rights reserved.',
      
      emergency: 'EMERGENCY',
      appName: 'SARPARAKSHAK',
      appSubtitle: 'Snake rescue and hospital finder',
      nearbyHospitals: 'Nearby Hospitals',
      nearbyRescuers: 'Nearby Rescuers',
      found: 'found',
      noHospitals: 'No Hospitals Found',
      noRescuers: 'No Rescuers Found',
      tryAgain: 'Try Again',
      findingHospitals: 'Finding nearby hospitals...',
      findingRescuers: 'Finding nearby rescuers...',
      loadingSubtext: 'This may take a moment',
      hospitalsNotFound: 'We couldn\'t find any hospitals in your current location. Please check your internet connection or try expanding your search radius.',
      rescuersNotFound: 'We couldn\'t find any snake rescuers in your current location. Please check your internet connection or try expanding your search radius.',
      settings: 'Settings',
      aboutApp: 'About App',
      learnMore: 'Learn more about features',
      language: 'Language',
      feedback: 'Feedback',
      helpImprove: 'Help us improve',
      logout: 'Logout',
      signOut: 'Sign out of your account',
      home: 'Home',
      rescuer: 'Rescuer',
      snakeId: 'Snake ID',
      firstAid: 'First Aid',
      
      snakeIdentifier: 'Snake Identifier',
      aiPowered: 'AI-powered identification',
      photo: 'Photo',
      describe: 'Describe',
      describeSnake: 'Describe the Snake',
      describePlaceholder: 'Describe size, color, patterns, head shape...',
      quickFeatures: 'Quick features (tap to add)',
      identifySnake: 'Identify Snake',
      snakeIdentified: 'Snake Identified',
      dangerLevel: 'DANGER',
      emergencySnakeBite: 'Emergency: Snake Bite',
      emergencyInstructions: 'If bitten, call 108 immediately. Keep victim calm, remove jewelry, and get medical help fast.',
      analyzing: 'Analyzing snake characteristics...',
      pleaseWait: 'Please wait',
      openCamera: 'Open Camera',
      gallery: 'Gallery',
      retake: 'Retake',
      close: 'Close',
      cameraPermissionRequired: 'Camera permission required\nPlease enable in settings',
      cameraPlaceholder: 'Tap camera button below to start',

      firstAidTitle: 'Snake Bite First Aid',
      firstAidSubtitle: 'Essential steps to save lives',
      immediateActions: 'Immediate Actions',
      step1Title: 'Call Emergency',
      step1Desc: 'Call 108 or local emergency services immediately. Time is critical in snake bite cases.',
      step2Title: 'Keep Calm & Still',
      step2Desc: 'Keep the victim calm and still. Movement can spread venom faster through the body.',
      step3Title: 'Remove Items',
      step3Desc: 'Remove jewelry, watches, or tight clothing near the bite before swelling begins.',
      step4Title: 'Position Patient',
      step4Desc: 'Keep the bitten limb below heart level. Lie the patient down if possible.',
      step5Title: 'Clean the Wound',
      step5Desc: 'Gently clean the bite with water if available. Do not use alcohol or antiseptics.',
      step6Title: 'Mark Swelling',
      step6Desc: 'Mark the edge of swelling with a pen and time to track progression.',
      
      doNotDo: 'DO NOT DO',
      dontCutSuck: 'Cut or suck the wound',
      dontIce: 'Apply ice or cold compress',
      dontTournique: 'Apply tourniquet',
      dontAlcohol: 'Give alcohol or painkillers',
      dontDelay: 'Delay medical treatment',
      dontTraditional: 'Use traditional remedies',
      
      warningTitle: 'Emergency Warning',
      warningText: 'Every minute counts! Get professional medical help immediately. This guide is for first aid only.',
      
      emergencyNumbers: 'Emergency Numbers',
      nationalEmergency: 'National Emergency: 108',
      ambulanceService: 'Ambulance: 102',
      poisonHelpline: 'Poison Helpline: 1066',
      
      symptoms: 'Watch for Symptoms',
      symptomsDesc: 'Monitor for these signs and inform medical professionals:',
      symptom1: 'Swelling and pain at bite site',
      symptom2: 'Difficulty breathing or swallowing',
      symptom3: 'Nausea, vomiting, or dizziness',
      symptom4: 'Blurred vision or drooping eyelids',
      symptom5: 'Rapid pulse or weakness',
      symptom6: 'Bleeding or bruising',
      
      disclaimer: 'Medical Disclaimer',
      disclaimerText: 'This information is for educational purposes only and should not replace professional medical advice. Always consult healthcare professionals for medical emergencies.'
    },
    
    hindi: {
      appTagline: 'आपका आपातकालीन सांप बचाव साथी',
      version: 'संस्करण 1.0.0',
      whatWeDo: 'हम क्या करते हैं',
      aboutDescription: 'सर्परक्षक आपका व्यापक आपातकालीन साथी है, जो सांप की घटनाओं को सुरक्षित और कुशलतापूर्वक संभालने के लिए डिज़ाइन किया गया है। हम आपको नजदीकी अस्पतालों, प्रमाणित सांप बचावकर्ताओं से जोड़ते हैं, और उन्नत एआई तकनीक का उपयोग करके त्वरित सांप पहचान प्रदान करते हैं। हमारा मिशन आपातकालीन स्थितियों और पेशेवर सहायता के बीच की खाई को पाटकर जीवन बचाना है।',
      keyFeatures: 'मुख्य विशेषताएं',
      feature1Title: 'नजदीकी अस्पताल',
      feature1Desc: 'अपने स्थान के पास आपातकालीन अस्पतालों और चिकित्सा केंद्रों को वास्तविक समय की दूरी और संपर्क जानकारी के साथ खोजें।',
      feature2Title: 'सांप बचावकर्ता',
      feature2Desc: 'प्रमाणित सांप बचावकर्ताओं और वन्यजीव विशेषज्ञों से जुड़ें जो सुरक्षित रूप से सांप की घटनाओं को संभाल सकते हैं।',
      feature3Title: 'सांप पहचान',
      feature3Desc: 'एआई-संचालित छवि पहचान या विस्तृत विवरण मिलान का उपयोग करके सांप की प्रजातियों की पहचान करें।',
      feature4Title: 'जीपीएस नेविगेशन',
      feature4Desc: 'एकीकृत मानचित्रों का उपयोग करके अस्पतालों और बचावकर्ता स्थानों के लिए टर्न-बाय-टर्न दिशा-निर्देश प्राप्त करें।',
      feature5Title: 'आपातकालीन संपर्क',
      feature5Desc: 'आपातकालीन हेल्पलाइन और त्वरित कॉलिंग के लिए त्वरित पहुँच।',
      feature6Title: '24/7 उपलब्धता',
      feature6Desc: 'आपातकालीन सेवाओं और वास्तविक समय बचाव समन्वय तक चौबीसों घंटे पहुँच।',
      ourImpact: 'हमारा प्रभाव',
      stat1Label: 'सूचीबद्ध अस्पताल',
      stat2Label: 'प्रमाणित बचावकर्ता',
      stat3Label: 'प्रजाति सटीकता',
      stat4Label: 'सहायता उपलब्ध',
      getInTouch: 'संपर्क करें',
      supportEmail: 'support@sarparakshak.com',
      supportPhone: '+91 123 456 7890',
      footerText: 'सुरक्षित समुदायों के लिए ❤️ के साथ बनाया गया\n© 2024 सर्परक्षक। सर्वाधिकार सुरक्षित।',
      
      emergency: 'आपातकाल',
      appName: 'सर्परक्षक',
      appSubtitle: 'सांप बचाव और अस्पताल खोजक',
      nearbyHospitals: 'नजदीकी अस्पताल',
      nearbyRescuers: 'नजदीकी बचावकर्ता',
      found: 'मिले',
      noHospitals: 'कोई अस्पताल नहीं मिला',
      noRescuers: 'कोई बचावकर्ता नहीं मिला',
      tryAgain: 'पुनः प्रयास करें',
      findingHospitals: 'आस-पास के अस्पताल ढूंढ रहे हैं...',
      findingRescuers: 'आस-पास के बचावकर्ता ढूंढ रहे हैं...',
      loadingSubtext: 'इसमें कुछ पल लग सकते हैं',
      hospitalsNotFound: 'हमें आपके वर्तमान स्थान पर कोई अस्पताल नहीं मिला। कृपया अपना इंटरनेट कनेक्शन जांचें या अपनी खोज त्रिज्या बढ़ाने का प्रयास करें।',
      rescuersNotFound: 'हमें आपके वर्तमान स्थान पर कोई सांप बचावकर्ता नहीं मिला। कृपया अपना इंटरनेट कनेक्शन जांचें या अपनी खोज त्रिज्या बढ़ाने का प्रयास करें।',
      settings: 'सेटिंग्स',
      aboutApp: 'ऐप के बारे में',
      learnMore: 'विशेषताओं के बारे में अधिक जानें',
      language: 'भाषा',
      feedback: 'प्रतिक्रिया',
      helpImprove: 'हमें बेहतर बनाने में मदत करें',
      logout: 'लॉगआउट',
      signOut: 'अपने खाते से साइन आउट करें',
      home: 'होम',
      rescuer: 'बचावकर्ता',
      snakeId: 'सांप पहचान',
      firstAid: 'प्राथमिक चिकित्सा',
      
      snakeIdentifier: 'सांप पहचानकर्ता',
      aiPowered: 'एआई-संचालित पहचान',
      photo: 'फोटो',
      describe: 'वर्णन करें',
      describeSnake: 'सांप का वर्णन करें',
      describePlaceholder: 'आकार, रंग, पैटर्न, सिर का आकार वर्णित करें...',
      quickFeatures: 'त्वरित विशेषताएं (जोड़ने के लिए टैप करें)',
      identifySnake: 'सांप की पहचान करें',
      snakeIdentified: 'सांप की पहचान हो गई',
      dangerLevel: 'खतरा स्तर',
      emergencySnakeBite: 'आपातकाल: सांप का काटना',
      emergencyInstructions: 'काटे जाने पर तुरंत 108 पर कॉल करें। पीड़ित को शांत रखें, गहने निकालें, और तुरंत चिकित्सा सहायता लें।',
      analyzing: 'सांप की विशेषताओं का विश्लेषण किया जा रहा है...',
      pleaseWait: 'कृपया प्रतीक्षा करें',
      openCamera: 'कैमरा खोलें',
      gallery: 'गैलरी',
      retake: 'फिर से लें',
      close: 'बंद करें',
      cameraPermissionRequired: 'कैमरा अनुमति आवश्यक\nकृपया सेटिंग्स में सक्षम करें',
      cameraPlaceholder: 'शुरू करने के लिए नीचे कैमरा बटन टैप करें',

      firstAidTitle: 'सांप काटने पर प्राथमिक चिकित्सा',
      firstAidSubtitle: 'जीवन बचाने के लिए आवश्यक कदम',
      immediateActions: 'तत्काल कार्रवाई',
      step1Title: 'आपातकालीन कॉल करें',
      step1Desc: 'तुरंत 108 या स्थानीय आपातकालीन सेवाओं को कॉल करें। सांप काटने के मामलों में समय महत्वपूर्ण है।',
      step2Title: 'शांत और स्थिर रहें',
      step2Desc: 'पीड़ित को शांत और स्थिर रखें। हिलना-डुलना जहर को शरीर में तेजी से फैला सकता है।',
      step3Title: 'वस्तुएं हटाएं',
      step3Desc: 'सूजन शुरू होने से पहले काटने के पास के गहने, घड़ी या तंग कपड़े हटा दें।',
      step4Title: 'रोगी को स्थिति दें',
      step4Desc: 'कटे हुए अंग को दिल के स्तर से नीचे रखें। यदि संभव हो तो रोगी को लिटा दें।',
      step5Title: 'घाव साफ करें',
      step5Desc: 'यदि उपलब्ध हो तो काटने को पानी से धीरे से साफ करें। अल्कोहल या एंटीसेप्टिक का उपयोग न करें।',
      step6Title: 'सूजन को चिह्नित करें',
      step6Desc: 'प्रगति को ट्रैक करने के लिए सूजन के किनारे को पेन और समय के साथ चिह्नित करें।',
      
      doNotDo: 'न करें',
      dontCutSuck: 'घाव को काटना या चूसना',
      dontIce: 'बर्फ या ठंडी सिकाई लगाना',
      dontTournique: 'टूर्निकेट लगाना',
      dontAlcohol: 'शराब या दर्द निवारक देना',
      dontDelay: 'चिकित्सा उपचार में देरी करना',
      dontTraditional: 'पारंपरिक उपचार का उपयोग',
      
      warningTitle: 'आपातकालीन चेतावनी',
      warningText: 'हर मिनट मायने रखता है! तुरंत पेशेवर चिकित्सा सहायता लें। यह गाइड केवल प्राथमिक चिकित्सा के लिए है।',
      
      emergencyNumbers: 'आपातकालीन नंबर',
      nationalEmergency: 'राष्ट्रीय आपातकाल: 108',
      ambulanceService: 'एम्बुलेंस: 102',
      poisonHelpline: 'जहर हेल्पलाइन: 1066',
      
      symptoms: 'लक्षणों पर ध्यान दें',
      symptomsDesc: 'इन संकेतों की निगरानी करें और चिकित्सा पेशेवरों को बताएं:',
      symptom1: 'काटने की जगह पर सूजन और दर्द',
      symptom2: 'सांस लेने या निगलने में कठिनाई',
      symptom3: 'मतली, उल्टी, या चक्कर आना',
      symptom4: 'धुंधली दृष्टि या पलकों का गिरना',
      symptom5: 'तेज नब्ज या कमजोरी',
      symptom6: 'खून बहना या नील',
      
      disclaimer: 'चिकित्सा अस्वीकरण',
      disclaimerText: 'यह जानकारी केवल शैक्षिक उद्देश्यों के लिए है और पेशेवर चिकित्सा सलाह की जगह नहीं ले सकती। चिकित्सा आपात स्थितियों के लिए हमेशा स्वास्थ्य पेशेवरों से सलाह लें।'
    },
    
    marathi: {
      appTagline: 'तुमचा आपत्कालीन साप बचाव साथी',
      version: 'आवृत्ती 1.0.0',
      whatWeDo: 'आम्ही काय करतो',
      aboutDescription: 'सर्परक्षक हा तुमचा सर्वसमावेशक आपत्कालीन साथी आहे, जो सापाच्या घटनांना सुरक्षित आणि कार्यक्षमपणे हाताळण्यासाठी डिझाइन केला आहे. आम्ही तुम्हाला जवळच्या रुग्णालये, प्रमाणित साप बचावकर्त्यांशी जोडतो आणि प्रगत एआय तंत्रज्ञानाचा वापर करून त्वरित साप ओळख प्रदान करतो. आमचे ध्येय म्हणजे आपत्कालीन परिस्थिती आणि व्यावसायिक मदत यांच्यातील दरी भरून जीव वाचवणे.',
      keyFeatures: 'मुख्य वैशिष्ट्ये',
      feature1Title: 'जवळची रुग्णालये',
      feature1Desc: 'तुमच्या स्थानाजवळील आपत्कालीन रुग्णालये आणि वैद्यकीय केंद्रे वास्तविक वेळ अंतर आणि संपर्क माहितीसह शोधा.',
      feature2Title: 'साप बचावकर्ते',
      feature2Desc: 'प्रमाणित साप बचावकर्ते आणि वन्यजीव तज्ज्ञांशी संपर्क साधा जे सापाच्या घटनांना सुरक्षितपणे हाताळू शकतात.',
      feature3Title: 'साप ओळख',
      feature3Desc: 'एआय-सक्षम प्रतिमा ओळख किंवा तपशीलवार वर्णन जुळवून सापाच्या प्रजाती ओळखा.',
      feature4Title: 'GPS नेव्हिगेशन',
      feature4Desc: 'एकत्रित नकाशांचा वापर करून रुग्णालये आणि बचावकर्त्यांच्या ठिकाणांसाठी टर्न-बाय-टर्न मार्गदर्शन मिळवा.',
      feature5Title: 'आपत्कालीन संपर्क',
      feature5Desc: 'आपत्कालीन हेल्पलाइन आणि त्वरित कॉलिंगसाठी जलद प्रवेश.',
      feature6Title: '२४/७ उपलब्धता',
      feature6Desc: 'आपत्कालीन सेवा आणि रिअल-टाइम बचाव समन्वयासाठी चौबीस तास प्रवेश.',
      ourImpact: 'आमचा प्रभाव',
      stat1Label: 'नोंदणीकृत रुग्णालये',
      stat2Label: 'प्रमाणित बचावकर्ते',
      stat3Label: 'प्रजाती अचूकता',
      stat4Label: 'सहाय्यता उपलब्ध',
      getInTouch: 'संपर्क साधा',
      supportEmail: 'support@sarparakshak.com',
      supportPhone: '+91 123 456 7890',
      footerText: 'सुरक्षित समुदायांसाठी प्रेमाने तयार केले\n© 2024 सर्परक्षक. सर्व हक्क राखीव.',
      
      emergency: 'आणीबाणी',
      appName: 'सर्परक्षक',
      appSubtitle: 'साप बचाव आणि रुग्णालय शोधक',
      nearbyHospitals: 'जवळची रुग्णालये',
      nearbyRescuers: 'जवळचे बचावकर्ते',
      found: 'सापडले',
      noHospitals: 'कुठेही रुग्णालय सापडले नाही',
      noRescuers: 'कुठेही बचावकर्ते सापडले नाही',
      tryAgain: 'पुन्हा प्रयत्न करा',
      findingHospitals: 'जवळची रुग्णालये शोधत आहे...',
      findingRescuers: 'जवळचे बचावकर्ते शोधत आहे...',
      loadingSubtext: 'यास थोडा वेळ लागू शकतो',
      hospitalsNotFound: 'आम्हाला तुमच्या सध्याच्या ठिकाणी कोणतीही रुग्णालये सापडली नाहीत. कृपया तुमचा इंटरनेट कनेक्शन तपासा किंवा तुमची शोध त्रिज्या वाढवण्याचा प्रयत्न करा.',
      rescuersNotFound: 'आम्हाला तुमच्या सध्याच्या ठिकाणी कोणतेही साप बचावकर्ते सापडले नाहीत. कृपया तुमचा इंटरनेट कनेक्शन तपासा किंवा तुमची शोध त्रिज्या वाढवण्याचा प्रयत्न करा.',
      settings: 'सेटिंग्ज',
      aboutApp: 'ॲप बद्दल',
      learnMore: 'वैशिष्ट्यांबद्दल अधिक जाणून घ्या',
      language: 'भाषा',
      feedback: 'अभिप्राय',
      helpImprove: 'आम्हाला सुधारण्यात मदत करा',
      logout: 'लॉगआउट',
      signOut: 'तुमच्या खात्यातून साइन आउट करा',
      home: 'होम',
      rescuer: 'बचावकर्ता',
      snakeId: 'साप ओळख',
      firstAid: 'प्राथमिक उपचार',
      
      snakeIdentifier: 'साप ओळखकर्ता',
      aiPowered: 'कृत्रिम बुद्धिमत्ता-चालित ओळख',
      photo: 'फोटो',
      describe: 'वर्णन करा',
      describeSnake: 'सापाचे वर्णन करा',
      describePlaceholder: 'आकार, रंग, नमुने, डोक्याचा आकार वर्णन करा...',
      quickFeatures: 'द्रुत वैशिष्ट्ये (जोडण्यासाठी टॅप करा)',
      identifySnake: 'साप ओळखा',
      snakeIdentified: 'साप ओळखला गेला',
      dangerLevel: 'धोका स्तर',
      emergencySnakeBite: 'आणीबाणी: सापाचे चावणे',
      emergencyInstructions: 'चावल्यास, त्वरित 108 वर कॉल करा. बळी ठरलेल्याला शांत ठेवा, दागिने काढून टाका आणि वैद्यकीय मदत मिळवा.',
      analyzing: 'सापाची वैशिष्ट्ये विश्लेषित केली जात आहेत...',
      pleaseWait: 'कृपया थांबा',
      openCamera: 'कॅमेरा उघडा',
      gallery: 'गॅलरी',
      retake: 'पुन्हा घ्या',
      close: 'बंद करा',
      cameraPermissionRequired: 'कॅमेरा परवानगी आवश्यक\nकृपया सेटिंग्जमध्ये सक्षम करा',
      cameraPlaceholder: 'सुरू करण्यासाठी खाली कॅमेरा बटण टॅप करा',

      firstAidTitle: 'सापाच्या चाव्यावर प्राथमिक उपचार',
      firstAidSubtitle: 'जीव वाचवण्यासाठी आवश्यक पावले',
      immediateActions: 'तत्काळ कृती',
      step1Title: 'आणीबाणी कॉल करा',
      step1Desc: 'त्वरित 108 किंवा स्थानिक आणीबाणी सेवांना कॉल करा. सापाच्या चाव्याच्या प्रकरणांमध्ये वेळ महत्त्वाचा आहे.',
      step2Title: 'शांत आणि स्थिर राहा',
      step2Desc: 'बळी ठरलेल्याला शांत आणि स्थिर ठेवा. हालचाल केल्याने विष शरीरात वेगाने पसरू शकते.',
      step3Title: 'वस्तू काढून टाका',
      step3Desc: 'सूज येण्यापूर्वी चावण्याजवळचे दागिने, घड्याळ किंवा घट्ट कपडे काढून टाका.',
      step4Title: 'रुग्णाची स्थिती',
      step4Desc: 'चावलेला अंग हृदयाच्या पातळीपेक्षा खाली ठेवा. शक्य असल्यास रुग्णाला झोपवा.',
      step5Title: 'जखम स्वच्छ करा',
      step5Desc: 'उपलब्ध असल्यास चावणे पाण्याने हळूवारपणे स्वच्छ करा. अल्कोहोल किंवा अँटिसेप्टिक वापरू नका.',
      step6Title: 'सूज चिन्हांकित करा',
      step6Desc: 'प्रगती ट्रॅक करण्यासाठी पेन आणि वेळेसह सूजाच्या काठावर खूण करा.',
      
      doNotDo: 'करू नका',
      dontCutSuck: 'जखम कापणे किंवा चोखणे',
      dontIce: 'बर्फ किंवा थंड पट्टी लावणे',
      dontTournique: 'टूर्निकेट लावणे',
      dontAlcohol: 'दारू किंवा वेदनाशामक देणे',
      dontDelay: 'वैद्यकीय उपचारात विलंब करणे',
      dontTraditional: 'पारंपारिक उपाय वापरणे',

      warningTitle: 'आणीबाणी चेतावणी',
      warningText: 'प्रत्येक मिनिट महत्त्वाचा आहे! त्वरित व्यावसायिक वैद्यकीय मदत घ्या. हे मार्गदर्शन केवळ प्राथमिक उपचारासाठी आहे.',

      emergencyNumbers: 'आणीबाणी क्रमांक',
      nationalEmergency: 'राष्ट्रीय आणीबाणी: 108',
      ambulanceService: 'रुग्णवाहिका: 102',
      poisonHelpline: 'विष हेल्पलाइन: 1066',

      symptoms: 'लक्षणांवर लक्ष ठेवा',
      symptomsDesc: 'या संकेतांवर लक्ष ठेवा आणि वैद्यकीय व्यावसायिकांना कळवा:',
      symptom1: 'चावण्याच्या जागी सूज आणि वेदना',
      symptom2: 'श्वास घेण्यात किंवा गिळण्यात अडचण',
      symptom3: 'मळमळ, उलट्या किंवा चक्कर येणे',
      symptom4: 'अंधुक दृष्टी किंवा पापण्या गळणे',
      symptom5: 'जलद नाडी किंवा अशक्तपणा',
      symptom6: 'रक्तस्त्राव किंवा जखमा',

      disclaimer: 'वैद्यकीय अस्वीकरण',
      disclaimerText: 'ही माहिती केवळ शैक्षणिक हेतूंसाठी आहे आणि व्यावसायिक वैद्यकीय सल्ल्याची जागा घेऊ शकत नाही. वैद्यकीय आपत्कालीन परिस्थितींसाठी नेहमी आरोग्य व्यावसायिकांचा सल्ला घ्या.',

      emergencyCall: 'आणीबाणी कॉल',
      call: 'कॉल करा',
      cancel: 'रद्द करा'
    }
  };

  const t = (key, params) => {
    let value = translations[language]?.[key] || key || '';
    if (params && typeof value === 'string') {
      Object.keys(params).forEach(paramKey => {
        value = value.replace(`{${paramKey}}`, params[paramKey]);
      });
    }
    return value;
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};