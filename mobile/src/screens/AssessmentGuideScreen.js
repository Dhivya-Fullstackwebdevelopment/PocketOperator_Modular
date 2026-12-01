import React,{useState,useEffect,useRef} from 'react';
import {View,Text,Image,Animated,TextInput,TouchableOpacity,ScrollView,StyleSheet,AppState,Linking,Alert,ActivityIndicator,Switch,SafeAreaView,StatusBar} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ExpoSpeechRecognitionModule as Speech,useSpeechRecognitionEvent} from 'expo-speech-recognition';
import {Ionicons} from '@expo/vector-icons';import {LinearGradient} from 'expo-linear-gradient';import * as FileSystem from 'expo-file-system/legacy';import * as Sharing from 'expo-sharing';
import Orb from '../components/Orb';
import {styles} from '../theme/styles';
import DevItem from '../components/DevItem';
import {createApi} from '../services/api';

export default function AssessmentGuideScreen(props){const {start,card,title,line}=props;return (card(<>{title('Candidate requirements')}{line('One meal, quantity one, INR inclusive, fictional pickup. Cheapest available match; ID tie-break. Explicit approval, freshness, idempotency, persistent history, tool trace and Maps fallback.')}{line('Submit APK, source, README, 3–5 minute demo, trace, engineering note and verification results within 24 hours of agreed start.')}{line('Demo: voice, confirmation, changed availability, Maps and history. Record Android device/version, measured latency and approximate model cost. Include automated approval, stale and concurrent confirmation tests and manual permission, network, resume and Maps fallback results.')}{line('Scoring: mobile 30, backend 25, AI 25, reliability 10, live walkthrough 10. Email info@lynky.tech. Subject: Mobile Developer Assessment - Your Name. Disclose AI assistance and incomplete work.')}</>));}
