import React,{useState,useEffect,useRef} from 'react';
import {View,Text,Image,Animated,TextInput,TouchableOpacity,ScrollView,StyleSheet,AppState,Linking,Alert,ActivityIndicator,Switch,SafeAreaView,StatusBar} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ExpoSpeechRecognitionModule as Speech,useSpeechRecognitionEvent} from 'expo-speech-recognition';
import {Ionicons} from '@expo/vector-icons';import {LinearGradient} from 'expo-linear-gradient';import * as FileSystem from 'expo-file-system/legacy';import * as Sharing from 'expo-sharing';
import Orb from '../components/Orb';
import {styles} from '../theme/styles';
import DevItem from '../components/DevItem';
import {createApi} from '../services/api';

export default function OrderHistoryScreen(props){const {T,S,D,C,orders,maps,btn,card,title,line,food}=props;return (<>{title('Order history')}{orders.map(o=>card(<>{food(o.item)}{title(o.item.name)}{line(`${o.restaurant.name} · ₹${o.total}`)}{line(o.status+' · '+new Date(o.createdAt).toLocaleString())}{btn('Directions',()=>maps(o.restaurant),true)}{btn('Find similar meal',()=>{C(null);D('Find a '+(o.item.vegetarian?'vegetarian':'non-vegetarian')+' meal within '+o.total+' rupees');T('Home');S('');},true)}</>,o._id))}</>);}
