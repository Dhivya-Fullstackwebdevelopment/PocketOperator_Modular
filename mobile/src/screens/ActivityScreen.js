import React,{useState,useEffect,useRef} from 'react';
import {View,Text,Image,Animated,TextInput,TouchableOpacity,ScrollView,StyleSheet,AppState,Linking,Alert,ActivityIndicator,Switch,SafeAreaView,StatusBar} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ExpoSpeechRecognitionModule as Speech,useSpeechRecognitionEvent} from 'expo-speech-recognition';
import {Ionicons} from '@expo/vector-icons';import {LinearGradient} from 'expo-linear-gradient';import * as FileSystem from 'expo-file-system/legacy';import * as Sharing from 'expo-sharing';
import Orb from '../components/Orb';
import {styles} from '../theme/styles';
import DevItem from '../components/DevItem';
import {createApi} from '../services/api';

export default function ActivityScreen(props){const {runs,refresh,work,btn,card,title,line}=props;return (<>{btn('Refresh activity',refresh,true)}{btn('Export JSON trace',()=>work(async()=>{const path=FileSystem.cacheDirectory+'pocket-trace.json';await FileSystem.writeAsStringAsync(path,JSON.stringify(runs,null,2));await Sharing.shareAsync(path);}))}{runs.map(r=>card(<>{title(r.status)}{line(r._id)}{r.events.map((e,i)=><View key={i} style={{marginTop:8}}>{line(e.tool+' · '+new Date(e.at).toLocaleTimeString())}{line(JSON.stringify(e.outcome))}{line(JSON.stringify(e.input||{}))}</View>)}</>,r._id))}</>);}
