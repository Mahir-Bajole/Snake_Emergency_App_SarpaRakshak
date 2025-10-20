import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import SplashScreen from './components/SplashScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Login from './components/Login';
import OTPVerification from './components/OTPVerification';

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Home from './components/Home';
import { LanguageProvider } from './components/LanguageContext';
import FirstAid from './components/FirstAid';
import AboutApp from './components/AboutApp'; 
import SnakeIdentification from './components/SnakeIdentification';
import RegistrationType from './components/RegistrationType';
import HospitalRegistration from './components/HospitalRegistration';
import RescuerRegistration from './components/RescuerRegistration';
import RescuerStatus from './components/RescuerStatus';
import HospitalStatus from './components/HospitalStatus';

import LanguageScreen from './components/LanguageScreen';
const Stack = createStackNavigator();

export default function App() {
  return (
     <LanguageProvider>
    
      <NavigationContainer>
        <Stack.Navigator initialRouteName="SplashScreen" screenOptions={{ headerShown: false }}>
          
          
          <Stack.Screen name="SplashScreen">
            {(props) => (
              <SplashScreen
                {...props}
                onComplete={async () => {
                  try {
                    const token = await AsyncStorage.getItem('authToken');
                    if (token) {
                  
                      props.navigation.replace('Home');
                    } else {
                      props.navigation.replace('Login');
                    }
                  } catch (err) {
                
                    console.warn('Error reading auth token:', err);
                    props.navigation.replace('Login');
                  }
                }}
              />
            )}
          </Stack.Screen>

   
          <Stack.Screen name="Login">
            {(props) => (
              <Login 
                {...props}
                navigation={props.navigation}
                onLogin={(email) => props.navigation.navigate('OTPVerification', { email })}
              />
            )}
          </Stack.Screen>

          <Stack.Screen name="OTPVerification">
            {(props) => (
              <OTPVerification 
                {...props}
                email={props.route.params?.email}
                onVerify={() => props.navigation.replace('Home')}
              />
            )}
          </Stack.Screen>

  
          <Stack.Screen name="RegistrationType" component={RegistrationType} />
          <Stack.Screen name="HospitalRegistration" component={HospitalRegistration} />
          <Stack.Screen name="HospitalStatus" component={HospitalStatus} />
          <Stack.Screen name="RescuerRegistration" component={RescuerRegistration} />
          <Stack.Screen name="RescuerStatus" component={RescuerStatus} />

        
          <Stack.Screen name="Home">
            {(props) => (
              <Home 
                {...props}
                onNavigateToAbout={() => props.navigation.navigate('AboutApp')}
                onNavigateToSnakeID={() => props.navigation.navigate('SnakeIdentification')}
                onNavigateToLanguage={() => props.navigation.navigate('Language')} // Add this line
                onLogout={async () => {
                  try {
                    await AsyncStorage.removeItem('authToken');
                    await AsyncStorage.removeItem('refreshToken');
                  } catch (err) {
                    console.warn('Error clearing tokens on logout', err);
                  }
                  props.navigation.replace('Login');
                }}
              />
            )}
          </Stack.Screen>

       
          <Stack.Screen name="AboutApp" component={AboutApp} />
          <Stack.Screen name="FirstAid" component={FirstAid} />

          
          <Stack.Screen name="SnakeIdentification" component={SnakeIdentification} />

       
          <Stack.Screen name="Language" component={LanguageScreen} />

        </Stack.Navigator>
      </NavigationContainer>
      </LanguageProvider>
    
  );
}