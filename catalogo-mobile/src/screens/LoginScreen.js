import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function LoginScreen({ navigation }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin() {

    if (!email || !password) {
      setError("Preencha todos os campos");
      return;
    }

    setError("");
    navigation.replace("Products");
  }

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Senha"
        secureTextEntry
        style={styles.input}
        onChangeText={setPassword}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Button title="Entrar" onPress={handleLogin} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    justifyContent:"center",
    padding:20
  },

  title:{
    fontSize:24,
    marginBottom:20,
    textAlign:"center"
  },

  input:{
    borderWidth:1,
    padding:10,
    marginBottom:10
  },

  error:{
    color:"red",
    marginBottom:10
  }
});