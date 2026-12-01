import React,{useState,useEffect,useRef} from 'react';
import {View,Text,Image,Animated,TextInput,TouchableOpacity,ScrollView,StyleSheet,AppState,Linking,Alert,ActivityIndicator,Switch,SafeAreaView,StatusBar} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ExpoSpeechRecognitionModule as Speech,useSpeechRecognitionEvent} from 'expo-speech-recognition';
import {Ionicons} from '@expo/vector-icons';import {LinearGradient} from 'expo-linear-gradient';import * as FileSystem from 'expo-file-system/legacy';import * as Sharing from 'expo-sharing';
import Orb from '../components/Orb';
import {styles} from '../theme/styles';
import DevItem from '../components/DevItem';
import {createApi} from '../services/api';

export default function BottomNavigation({tab,T,S}){return <View style={styles.nav}>{[['Home','home-outline'],['Explore','compass-outline'],['Orders','bag-outline'],['Activity','pulse-outline'],['Profile','person-outline']].map(([t,i])=><TouchableOpacity key={t} style={[styles.navItem,tab===t&&styles.selected]} onPress={()=>{T(t);S('');}}><Ionicons name={i} size={22} color={tab===t?'#8c409c':'#746879'}/><Text style={{fontSize:10,color:'#59495f'}}>{t}</Text></TouchableOpacity>)}</View>;}