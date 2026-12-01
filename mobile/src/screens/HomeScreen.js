import VoiceScreen from './VoiceScreen';
import React,{useState,useEffect,useRef} from 'react';
import {View,Text,Image,Animated,TextInput,TouchableOpacity,ScrollView,StyleSheet,AppState,Linking,Alert,ActivityIndicator,Switch,SafeAreaView,StatusBar} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ExpoSpeechRecognitionModule as Speech,useSpeechRecognitionEvent} from 'expo-speech-recognition';
import {Ionicons} from '@expo/vector-icons';import {LinearGradient} from 'expo-linear-gradient';import * as FileSystem from 'expo-file-system/legacy';import * as Sharing from 'expo-sharing';
import Orb from '../components/Orb';
import {styles} from '../theme/styles';
import DevItem from '../components/DevItem';
import {createApi} from '../services/api';

export default function HomeScreen(props){const {user,T,D,message,proposal,recording,chat,btn,card,line}=props;return (<>{card(<><Orb live={recording}/><Text style={styles.hero}>Hello, <Text style={{color:'#b65bb1'}}>ask me.</Text>{'\n'}Let’s find your meal.</Text>{line('Fictional pickup · AI meal assistant')}<VoiceScreen {...props}/>{btn('Try vegetarian lunch under ₹200',()=>D('Find the cheapest vegetarian lunch under 200 rupees and show directions.'),true)}</>)}{chat.slice(-6).map((c,i)=><View key={i}><Text style={styles.userBubble}>{c.user}</Text><Text style={styles.aiBubble}>{c.reply}</Text></View>)}{card(line(message))}{proposal&&btn('Review prepared order',()=>T('Orders'))}</>);}
