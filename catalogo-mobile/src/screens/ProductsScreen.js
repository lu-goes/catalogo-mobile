import React from "react";
import { View, Button, StyleSheet } from "react-native";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";

import MensProductsScreen from "./MensProductsScreen";
import WomensProductsScreen from "./WomensProductsScreen";

const Tab = createMaterialTopTabNavigator();

export default function ProductsScreen({ navigation }) {

  function handleLogout() {
    navigation.replace("Login");
  }

  return (
    <View style={styles.container}>

      <View style={styles.logoutContainer}>
        <Button
          title="Logout"
          onPress={handleLogout}
        />
      </View>

      <View style={styles.tabsContainer}>
        <Tab.Navigator
          screenOptions={{
            tabBarLabelStyle: { fontSize: 14 },
            tabBarStyle: { backgroundColor: "#f2f2f2" },
          }}
        >
          <Tab.Screen
            name="Masculino"
            component={MensProductsScreen}
          />

          <Tab.Screen
            name="Feminino"
            component={WomensProductsScreen}
          />
        </Tab.Navigator>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1
  },

  logoutContainer: {
    padding: 10
  },

  tabsContainer: {
    flex: 1
  }

});