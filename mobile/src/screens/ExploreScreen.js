import React,{useState,useEffect,useRef} from 'react';
import {View,Text,Image,Animated,TextInput,TouchableOpacity,ScrollView,StyleSheet,AppState,Linking,Alert,ActivityIndicator,Switch,SafeAreaView,StatusBar} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ExpoSpeechRecognitionModule as Speech,useSpeechRecognitionEvent} from 'expo-speech-recognition';
import {Ionicons} from '@expo/vector-icons';import {LinearGradient} from 'expo-linear-gradient';import * as FileSystem from 'expo-file-system/legacy';import * as Sharing from 'expo-sharing';
import Orb from '../components/Orb';
import {styles} from '../theme/styles';
import DevItem from '../components/DevItem';
import {createApi} from '../services/api';

export default function ExploreScreen(props){const {T,D,C,menu,filter,F,btn,card,title,line,food}=props;return (<>{card(<View style={styles.row}>{['all','veg','nonveg'].map(x=><TouchableOpacity key={x} onPress={()=>F(x)}><Text style={{color:filter===x?'#9b58a6':'#333',padding:8}}>{x}</Text></TouchableOpacity>)}</View>)}{menu.filter(x=>filter==='all'||x.vegetarian===(filter==='veg')).map(x=>card(<>{food(x)}{title(x.name)}{line(x.description)}{line(`₹${x.price} · ${x.available?'Available':'Unavailable'} · ${x.vegetarian?'Veg':'Non-veg'}`)}{x.available&&btn('Find matching meal',()=>{C(null);D('Find the cheapest '+(x.vegetarian?'vegetarian':'non-vegetarian')+' meal within '+x.price+' rupees');T('Home');},true)}</>,x.id))}</>);}
