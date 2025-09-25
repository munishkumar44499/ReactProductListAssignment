import React from "react";
import { View, TextInput, StyleSheet } from "react-native";

interface Props {
  onSearch: (query: string) => void;
  query: string;
  setQuery: (q: string) => void;
}

const SearchBar: React.FC<Props> = ({ onSearch, query, setQuery }) => {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search products..."
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={() => onSearch(query)}
        style={styles.input}
        returnKeyType="search"
      />
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: "#FFEBEE", // light red background
  },
  input: {
    backgroundColor: "#FFF3E0", // light orange input
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#FF5722", // orange border
    color: "#BF360C", // dark orange text
  },
});
