import React from 'react';
import {View,Text,TouchableOpacity,ScrollView,ActivityIndicator,SafeAreaView,StatusBar} from 'react-native';
import {Ionicons} from '@expo/vector-icons';import {LinearGradient} from 'expo-linear-gradient';
import useOperator from './src/hooks/useOperator';import {styles} from './src/theme/styles';import BottomNavigation from './src/navigation/BottomNavigation';
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import ExploreScreen from './src/screens/ExploreScreen';
import OrdersScreen from './src/screens/OrdersScreen';
import ActivityScreen from './src/screens/ActivityScreen';
import ProfileScreen from './src/screens/ProfileScreen';
const screens={Home:HomeScreen,Explore:ExploreScreen,Orders:OrdersScreen,Activity:ActivityScreen,Profile:ProfileScreen};
export default function App(){const p=useOperator();const Screen=screens[p.tab]||HomeScreen;if(!p.ready)return <ActivityIndicator style={{flex:1}}/>;return <SafeAreaView style={styles.safe}><StatusBar barStyle="dark-content"/><LinearGradient colors={['#fff4f3','#f0e5fa','#fff9f7']} style={{flex:1}}>{!p.user?<LoginScreen {...p}/>:<><View style={styles.header}><View><Text style={styles.eyebrow}>POCKET OPERATOR dfsvc</Text>{p.title(p.sub||p.tab)}</View><TouchableOpacity onPress={()=>{p.T('Profile');p.S('');}}><Ionicons name="person-circle-outline" size={36} color="#875399"/></TouchableOpacity></View><ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">{p.busy&&<ActivityIndicator color="#9b58a6"/>}<Screen {...p}/></ScrollView><BottomNavigation {...p}/></>}</LinearGradient></SafeAreaView>;}