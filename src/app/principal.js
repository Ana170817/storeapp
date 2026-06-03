import React from "react";
import {
 View,
 Text,
 StyleSheet
} from "react-native";

export default function Principal(){

 return(
  <View style={styles.container}>
   <Text style={styles.titulo}>
    Bienvenido a StoreApp
   </Text>

   <Text>
    Aquí aparecerán los productos.
   </Text>
  </View>
 );
}

const styles = StyleSheet.create({
 container:{
  flex:1,
  justifyContent:"center",
  alignItems:"center"
 },

 titulo:{
  fontSize:28,
  fontWeight:"bold",
  marginBottom:20
 }
});