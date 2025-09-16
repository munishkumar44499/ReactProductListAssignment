import React from "react";
import { View, ScrollView, TouchableOpacity, Text, StyleSheet } from "react-native";

export interface Category {
  name: string;
  slug: string;
  url: string;
}

interface Props {
  categories: Category[];
  onSelectCategory: (categorySlug: string | null) => void;
}

const CategoryFilter: React.FC<Props> = ({ categories, onSelectCategory }) => {
  console.log("Rendering CategoryFilter with categories:", categories);

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <TouchableOpacity
          style={[styles.chip, { backgroundColor: "#e0e0e0" }]}
          onPress={() => onSelectCategory(null)}
        >
          <Text style={styles.text}>All</Text>
        </TouchableOpacity>

        {categories.map((category) => {
          console.log("Rendering category for:", category);
          return (
            <TouchableOpacity
              key={category.slug}
              style={styles.chip}
              onPress={() => onSelectCategory(category.slug)}
            >
              <Text style={styles.text}>{category.name}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default CategoryFilter;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
  },
  chip: {
    backgroundColor: "#f1f3f5",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
  },
  text: {
    fontSize: 14,
    color: "#333",
  },
});
