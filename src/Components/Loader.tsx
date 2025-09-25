import React from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";

const Loader = () => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="small" color="#FF5722" />
    </View>
  );
};

export default Loader;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
  },
});
