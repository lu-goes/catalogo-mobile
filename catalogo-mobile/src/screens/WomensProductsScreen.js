import React, { useEffect, useState } from "react";
import { View, FlatList, Text, Image, StyleSheet } from "react-native";
import { api } from "../services/api";

export default function WomensProductsScreen() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await api.get("/products/category/women's clothing");
        setProducts(response.data);
      } catch (error) {
        console.log(error);
      }
    }

    loadProducts();
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.price}>$ {item.price}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10
  },
  card: {
    backgroundColor: "#fff",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    elevation: 2
  },
  image: {
    width: "100%",
    height: 150,
    resizeMode: "contain"
  },
  title: {
    fontSize: 14,
    marginTop: 5
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 5
  }
});