import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function ProductCard({ product, onPress }) {

  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>

      <Image
        source={{ uri: product.thumbnail }}
        style={styles.image}
      />

      <Text style={styles.title}>{product.title}</Text>

      <Text>R$ {product.price}</Text>

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({

  card:{
    padding:10,
    borderBottomWidth:1
  },

  image:{
    width:"100%",
    height:120
  },

  title:{
    fontWeight:"bold"
  }

});