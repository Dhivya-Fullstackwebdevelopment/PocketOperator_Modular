import React,{useState,useEffect} from 'react';
import {View,Text,Switch,TextInput,TouchableOpacity} from 'react-native';
import {styles} from '../theme/styles';
export default function DevItem({item,save}){const [price,P]=useState(String(item.price));useEffect(()=>P(String(item.price)),[item.price]);return <View style={styles.card}><Text style={styles.title}>{item.name}</Text><Switch value={item.available} onValueChange={available=>save({available})}/><TextInput style={styles.input} value={price} onChangeText={P} keyboardType="decimal-pad"/><TouchableOpacity style={styles.btn} onPress={()=>{if(price.trim()&&Number.isFinite(Number(price))&&Number(price)>=0)save({price:Number(price)});}}><Text style={styles.btnText}>Update price</Text></TouchableOpacity></View>}
