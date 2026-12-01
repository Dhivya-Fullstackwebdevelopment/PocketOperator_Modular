import React,{useState,useEffect,useRef} from 'react';
import {View,Text,Image,Animated,TextInput,TouchableOpacity,ScrollView,StyleSheet,AppState,Linking,Alert,ActivityIndicator,Switch,SafeAreaView,StatusBar} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ExpoSpeechRecognitionModule as Speech,useSpeechRecognitionEvent} from 'expo-speech-recognition';
import {Ionicons} from '@expo/vector-icons';import {LinearGradient} from 'expo-linear-gradient';import * as FileSystem from 'expo-file-system/legacy';import * as Sharing from 'expo-sharing';
import Orb from '../components/Orb';
import {styles} from '../theme/styles';
import DevItem from '../components/DevItem';
import {createApi} from '../services/api';

import ReviewOrderScreen from './ReviewOrderScreen';import OrderHistoryScreen from './OrderHistoryScreen';
export default function OrdersScreen(props){const {btn,S,sub,line,message}=props;return <>{line(message)}<View style={styles.row}>{btn('Current order',()=>S(''),true)}{btn('Order history',()=>S('History'),true)}</View>{sub==='History'?<OrderHistoryScreen {...props}/>:<ReviewOrderScreen {...props}/>}</>;}