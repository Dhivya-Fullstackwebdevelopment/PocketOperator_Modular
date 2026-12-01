import React,{useState,useEffect,useRef} from 'react';
import {View,Text,Image,Animated,TextInput,TouchableOpacity,ScrollView,StyleSheet,AppState,Linking,Alert,ActivityIndicator,Switch,SafeAreaView,StatusBar} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ExpoSpeechRecognitionModule as Speech,useSpeechRecognitionEvent} from 'expo-speech-recognition';
import {Ionicons} from '@expo/vector-icons';import {LinearGradient} from 'expo-linear-gradient';import * as FileSystem from 'expo-file-system/legacy';import * as Sharing from 'expo-sharing';
import Orb from '../components/Orb';
import {styles} from '../theme/styles';
import DevItem from '../components/DevItem';
import {createApi} from '../services/api';

export default function LoginScreen(props){const {email,E,password,PW,recording,showPassword,SP,login,btn,card,title,line,food}=props;return (<ScrollView contentContainerStyle={styles.login}><Orb live={recording}/><Text style={styles.hero}>Good food.{'\n'}<Text style={{color:'#b65bb1'}}>Less effort.</Text></Text>{line('Speak, discover and enjoy your next meal.')}{card(<>{title('Welcome back')}<TextInput style={styles.input} value={email} onChangeText={E} autoCapitalize="none" keyboardType="email-address"/><TextInput style={styles.input} value={password} onChangeText={PW} secureTextEntry={!showPassword} placeholder="Password"/>{btn(showPassword?'Hide password':'Show password',()=>SP(!showPassword),true)}{btn('Sign in',()=>login())}{btn('Continue as demo guest',()=>login(true),true)}{line('Demo only · Demo1234')}</>)}</ScrollView>);}
