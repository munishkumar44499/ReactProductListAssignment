import React from "react";
import { View, Text, Image, StyleSheet, Dimensions, TouchableOpacity } from "react-native";
import { Product } from "../ProductsService";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 36) / 2;

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />
      <Text style={styles.title} numberOfLines={2}>
        {product.title}
      </Text>
      <Text style={styles.price}>${product.price}</Text>
      <TouchableOpacity style={styles.button} activeOpacity={0.8}>
        <Text style={styles.buttonText}>Buy</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    margin: 6,
    width: CARD_WIDTH,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
    borderWidth: 1,
    borderColor: "#f0f0f0",
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: 130,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "#f6f6f6",
  },
  title: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 6,
    color: "#222",
    textAlign: "center",
  },
  price: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#007BFF",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#007BFF",
    borderRadius: 6,
    paddingVertical: 7,
    paddingHorizontal: 24,
    marginTop: 2,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
    letterSpacing: 0.5,
  },
});
