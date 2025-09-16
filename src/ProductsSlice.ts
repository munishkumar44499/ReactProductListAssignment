import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import ProductsService, { Product, ProductResponse } from "./ProductsService";

interface Category {
  name: string;
  slug: string;
  url: string;
}

interface ProductState {
  products: Product[];
  categories: Category[];
  searchTerm: string;
  selectedCategory: string | null;
  skip: number;
  limit: number;
  total: number;
  hasMore: boolean;
  loading: boolean;
  loadingCategories: boolean;
  error: string | null;
  errorCategories: string | null;
}

const initialState: ProductState = {
  products: [],
  categories: [],
  searchTerm: "",
  selectedCategory: null,
  skip: 0,
  limit: 10,
  total: 0,
  hasMore: true,
  loading: false,
  loadingCategories: false,
  error: null,
  errorCategories: null,
};

export const fetchProducts = createAsyncThunk<
  ProductResponse,
  { reset?: boolean },
  { state: { products: ProductState } }
>("products/fetchProducts", async ({ reset = false }, { getState }) => {
  const state = getState().products;
  const skip = reset ? 0 : state.skip;
  const { limit } = state;
  console.log("Fetching products with skip:", skip, "and limit:", limit);
  return await ProductsService.getProducts(limit, skip);
});

export const searchProducts = createAsyncThunk<ProductResponse, string>(
  "products/searchProducts",
  async (query) => {
    return await ProductsService.searchProducts(query, 10, 0);
  }
);

export const filterByCategory = createAsyncThunk<ProductResponse, string>(
  "products/filterByCategory",
  async (category) => {
    return await ProductsService.getProductsByCategory(category, 10, 0);
  }
);

export const fetchCategories = createAsyncThunk<Category[]>(
  "products/fetchCategories",
  async () => {
    return await ProductsService.getCategories();
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    clearProducts(state) {
      state.products = [];
      state.skip = 0;
      state.total = 0;
      state.hasMore = true;
    },
    setSearchTerm(state, action: PayloadAction<string>) {
      state.searchTerm = action.payload;
    },
    setSelectedCategory(state, action: PayloadAction<string | null>) {
      state.selectedCategory = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      const { products, total } = action.payload;

      if (state.skip === 0) {
        state.products = products;
      } else {
        state.products = [...state.products, ...products].filter(
          (v, i, a) => a.findIndex(t => t.id === v.id) === i
        );
      }

      state.total = total;
      state.skip += state.limit;
      state.hasMore = state.skip < total;
      state.loading = false;
    });
    builder.addCase(fetchProducts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || "Failed to fetch products";
    });

    builder.addCase(searchProducts.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(searchProducts.fulfilled, (state, action) => {
      state.products = action.payload.products;
      state.total = action.payload.total;
      state.skip = action.payload.products.length;
      state.hasMore = state.skip < state.total;
      state.loading = false;
    });
    builder.addCase(searchProducts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || "Search failed";
    });

    builder.addCase(filterByCategory.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(filterByCategory.fulfilled, (state, action) => {
      state.products = action.payload.products;
      state.total = action.payload.total;
      state.skip = action.payload.products.length;
      state.hasMore = state.skip < state.total;
      state.loading = false;
    });
    builder.addCase(filterByCategory.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || "Filter failed";
    });

    builder.addCase(fetchCategories.pending, (state) => {
      state.loadingCategories = true;
      state.errorCategories = null;
    });
    builder.addCase(fetchCategories.fulfilled, (state, action) => {
      state.categories = action.payload;
      state.loadingCategories = false;
    });
    builder.addCase(fetchCategories.rejected, (state, action) => {
      state.loadingCategories = false;
      state.errorCategories = action.error.message || "Failed to fetch categories";
    });
  },
});

export const { clearProducts, setSearchTerm, setSelectedCategory } = productsSlice.actions;

export default productsSlice.reducer;
