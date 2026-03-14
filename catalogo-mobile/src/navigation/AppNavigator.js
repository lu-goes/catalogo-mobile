import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "../screens/LoginScreen";
import ProductsScreen from "../screens/ProductsScreen";
import ProductDetailsScreen from "../screens/ProductDetailsScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">

        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Products"
          component={ProductsScreen}
          options={{ title: "Produtos" }}
        />

        <Stack.Screen
          name="Details"
          component={ProductDetailsScreen}
          options={{ title: "Detalhes do Produto" }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}