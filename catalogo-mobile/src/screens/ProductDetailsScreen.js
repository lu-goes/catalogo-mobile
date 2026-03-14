import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { api } from "../services/api";

export default function ProductDetailsScreen({ route }) {

  const { id } = route.params;

  const [product, setProduct] = useState(null);

  useEffect(() => {

    async function fetchProduct() {

      const response = await api.get(`/products/${id}`);

      setProduct(response.data);

    }

    fetchProduct();

  }, []);

  if (!product) return null;

  return (

    <View style={styles.container}>

      <Image
        source={{ uri: product.thumbnail }}
        style={styles.image}
      />

      <Text style={styles.title}>{product.title}</Text>

      <Text>{product.description}</Text>

      <Text>Preço: R$ {product.price}</Text>

      <Text>Desconto: {product.discountPercentage}%</Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    padding:20
  },

  image:{
    width:"100%",
    height:200
  },

  title:{
    fontSize:22,
    fontWeight:"bold"
  }

});