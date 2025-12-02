import React, {useState} from 'react';
import { StyleSheet} from 'react-native';
import * as Font from 'expo-font';
import AppLoading from 'expo-app-loading';
import MainStack from './navigate';

const fonts = () => Font.loadAsync({
    'mt-bold': require('./assets/fonts/Boldonse-Regular.ttf'),
    'mt-light': require('./assets/fonts/IBMPlexSans-VariableFont_wdth,wght.ttf'),
});

export default function App() {
  const [font, setFont] = useState(false);

  if (font) {
    return (
      <MainStack />
    );
  } 
  else {
    return (
      <AppLoading startAsync={fonts} onFinish={() => setFont(true)} onError={(err) => console.warn(err)}/>
    );
 
  }
}



const styles = StyleSheet.create({
  
});