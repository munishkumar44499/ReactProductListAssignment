// screens/ProductListDashboard.tsx
import React, { useEffect, useCallback } from "react";
import {
  View,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Text,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

import { RootState, AppDispatch } from "./store";
import { fetchCategories, fetchProducts, filterByCategory, searchProducts } from "./ProductsSlice";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchBar from "./Components/SearchBar";
import CategoryFilter from "./Components/CategoryFilter";
import ProductCard from "./Components/ProductCard";
import Loader from "./Components/Loader";

const ProductListDashboard = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { products, categories, loading, hasMore, searchTerm, selectedCategory } =
    useSelector((state: RootState) => state.products);
  const [searchQuery, setSearchQuery] = React.useState("");

  useEffect(() => {
    console.log("ProductListDashboard mounted, fetching initial data");
    dispatch(fetchProducts({ reset: true }));
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleSearch = useCallback(
    (query: string) => {
      setSearchQuery(query);
      if (query.trim().length > 0) {
        dispatch(searchProducts(query));
      } else {
        console.log("Search cleared, fetching all products");
        dispatch(fetchProducts({ reset: true }));
      }
    },
    [dispatch]
  );

  const handleCategorySelect = useCallback(
    (category: string | null) => {
      setSearchQuery(""); // Clear search bar when chip is clicked
      if (category) {
        dispatch(filterByCategory(category));
      } else {
        console.log("Category cleared, fetching all products");
        dispatch(fetchProducts({ reset: true }));
      }
    },
    [dispatch]
  );

  const loadMore = () => {
    if (!loading && hasMore && !searchTerm && !selectedCategory) {
      console.log("Loading more products...");
      dispatch(fetchProducts({ reset: false }));
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <SearchBar onSearch={handleSearch} query={searchQuery} setQuery={setSearchQuery} />
      <CategoryFilter categories={categories} onSelectCategory={handleCategorySelect} />

      {loading && products.length === 0 ? (
        <ActivityIndicator size="large" style={styles.loader} />
      ) : products.length === 0 ? (
        <View style={styles.noProductContainer}>
          <Text style={styles.noProductText}>No product found</Text>
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item, index) => {
            return item.id.toString();
          }}
          numColumns={2}
          renderItem={({ item, index }) => {
            if (!item || typeof item !== "object") {
              console.warn("Invalid product item:", item);
              return null;
            }
            return <ProductCard product={item} />;
          }}
          contentContainerStyle={styles.list}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            loading && products.length > 0 ? <Loader /> : null
          }
          initialNumToRender={10}
          removeClippedSubviews={true}
          getItemLayout={(_, index) => ({
            length: 250,
            offset: 250 * index,
            index,
          })}
        />
      )}
    </SafeAreaView>
  );
};

export default ProductListDashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  list: {
    padding: 10,
  },
  loader: {
    marginTop: 20,
  },
  noProductContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  noProductText: {
    fontSize: 18,
    color: "#FF5722",
    fontWeight: "600",
  },
});
