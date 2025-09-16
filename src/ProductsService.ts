
import APIClient from "./Client";
import { Category } from "./Components/CategoryFilter";

const ProductsService = {
  getProducts: async (limit: number, skip: number): Promise<ProductResponse> => {
    console.log("ProductsService: Fetching products with limit:", limit, "and skip:", skip);
    const response = await APIClient.get(`/products`, {
      params: { limit, skip },
    });
    console.log("ProductsService: Fetched products data:", response.data);
    return response.data;
  },

  searchProducts: async (query: string, limit: number, skip: number): Promise<ProductResponse> => {
    const response = await APIClient.get(`/products/search`, {
      params: { q: query, limit, skip },
    });
    return response.data;
  },

  getProductsByCategory: async (category: string, limit: number, skip: number): Promise<ProductResponse> => {
    const response = await APIClient.get(`/products/category/${category}`, {
      params: { limit, skip },
    });
    return response.data;
  },

  getCategories: async (): Promise<Category[]> => {
    const response = await APIClient.get(`/products/categories`);
    return response.data;
  },
};

export default ProductsService;

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface ProductResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}
