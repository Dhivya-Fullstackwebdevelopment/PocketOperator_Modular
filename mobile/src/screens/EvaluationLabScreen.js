import React,{useState,useEffect,useRef} from 'react';
import {View,Text,Image,Animated,TextInput,TouchableOpacity,ScrollView,StyleSheet,AppState,Linking,Alert,ActivityIndicator,Switch,SafeAreaView,StatusBar} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ExpoSpeechRecognitionModule as Speech,useSpeechRecognitionEvent} from 'expo-speech-recognition';
import {Ionicons} from '@expo/vector-icons';import {LinearGradient} from 'expo-linear-gradient';import * as FileSystem from 'expo-file-system/legacy';import * as Sharing from 'expo-sharing';
import Orb from '../components/Orb';
import {styles} from '../theme/styles';
import DevItem from '../components/DevItem';
import {createApi} from '../services/api';

export default function EvaluationLabScreen(props){const {T,proposal,menu,recording,offline,Offline,modelFail,ModelFail,missingMaps,MissingMaps,deny,Deny,empty,Empty,refresh,work,btn,card,title,line}=props;return (<>{card(<>{title('Catalogue evaluation')}{[['Network failure',offline,Offline],['Model failure',modelFail,ModelFail],['Missing Maps handler',missingMaps,MissingMaps],['Denied microphone',deny,Deny],['Empty recording',empty,Empty]].map(([label,value,set])=><View key={label} style={styles.row}><Text style={styles.body}>{label}</Text><Switch value={value} onValueChange={set}/></View>)}{line('Simulation controls only; not evidence of native tests.')}{btn('Reset seed catalogue',()=>work(async()=>{await api('/dev/reset','POST',{});await refresh();}))}</>)}{menu.map(x=><DevItem key={x.id} item={x} save={b=>work(async()=>{await api('/dev/items/'+x.id,'PATCH',b);await refresh();})}/>)}{card(<>{title('Device reliability')}{line('Prepare an order, deny microphone permission in Android settings, try empty speech, background and reopen. Verify proposal and text input remain.')}{btn('Return to assistant',()=>T('Home'),true)}</>)}</>);}
