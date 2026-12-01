import React,{useState,useEffect,useRef} from 'react';
import {View,Text,Image,Animated,TextInput,TouchableOpacity,ScrollView,StyleSheet,AppState,Linking,Alert,ActivityIndicator,Switch,SafeAreaView,StatusBar} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ExpoSpeechRecognitionModule as Speech,useSpeechRecognitionEvent} from 'expo-speech-recognition';
import {Ionicons} from '@expo/vector-icons';import {LinearGradient} from 'expo-linear-gradient';import * as FileSystem from 'expo-file-system/legacy';import * as Sharing from 'expo-sharing';
import Orb from '../components/Orb';
import {styles} from '../theme/styles';
import DevItem from '../components/DevItem';
import {createApi} from '../services/api';

export default function ReviewOrderScreen(props){const {proposal,confirm,cancel,btn,card,title,line,food}=props;return ((proposal?card(<>{title('Review sandbox pickup')}{food(proposal.item)}{title(proposal.item.name)}{line(proposal.restaurant.name)}{line('Quantity: 1 · All costs included')}{line('Subtotal: ₹'+proposal.item.price)}{line('Tax & fees: ₹0 · Pickup only')}{title('Total ₹'+proposal.item.price)}{btn('Confirm exact proposal',confirm)}{btn('Cancel',cancel,true)}</>):card(line('No prepared order'))));}
