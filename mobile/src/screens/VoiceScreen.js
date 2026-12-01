import React,{useState,useEffect,useRef} from 'react';
import {View,Text,Image,Animated,TextInput,TouchableOpacity,ScrollView,StyleSheet,AppState,Linking,Alert,ActivityIndicator,Switch,SafeAreaView,StatusBar} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ExpoSpeechRecognitionModule as Speech,useSpeechRecognitionEvent} from 'expo-speech-recognition';
import {Ionicons} from '@expo/vector-icons';import {LinearGradient} from 'expo-linear-gradient';import * as FileSystem from 'expo-file-system/legacy';import * as Sharing from 'expo-sharing';
import Orb from '../components/Orb';
import {styles} from '../theme/styles';
import DevItem from '../components/DevItem';
import {createApi} from '../services/api';

export default function VoiceScreen(props){const {draft,D,recording,voiceMsg,start,stop,send,btn,line}=props;return (<>{btn(recording?'Stop recording':'Start voice recording',recording?stop:start)}{line(recording?'Listening…':voiceMsg||'Voice or text · English')}<TextInput multiline style={styles.input} value={draft} onChangeText={D} placeholder="Ask for a meal…"/>{btn('Send request',send)}</>);}
