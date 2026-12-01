import EvaluationLabScreen from './EvaluationLabScreen';import AssessmentGuideScreen from './AssessmentGuideScreen';
import React,{useState,useEffect,useRef} from 'react';
import {View,Text,Image,Animated,TextInput,TouchableOpacity,ScrollView,StyleSheet,AppState,Linking,Alert,ActivityIndicator,Switch,SafeAreaView,StatusBar} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ExpoSpeechRecognitionModule as Speech,useSpeechRecognitionEvent} from 'expo-speech-recognition';
import {Ionicons} from '@expo/vector-icons';import {LinearGradient} from 'expo-linear-gradient';import * as FileSystem from 'expo-file-system/legacy';import * as Sharing from 'expo-sharing';
import Orb from '../components/Orb';
import {styles} from '../theme/styles';
import DevItem from '../components/DevItem';
import {createApi} from '../services/api';

export default function ProfileScreen(props){const {U,user,PW,T,sub,S,D,P,C,persist,btn,card,title,line}=props;return (<>{card(<>{title(user)}{line('Local demo session · not secure authentication')}{btn('Developer tools',()=>S('Developer tools'),true)}{btn('Assessment guide',()=>S('Assessment guide'),true)}{btn('Logout',async()=>{persist();await AsyncStorage.removeItem('user');U('');P(null);D('');C(null);PW('');T('Home');S('');},true)}</>)}{sub==='Developer tools'&&<EvaluationLabScreen {...props}/>} {sub==='Assessment guide'&&<AssessmentGuideScreen {...props}/>}</>);}
