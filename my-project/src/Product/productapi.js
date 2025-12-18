import api from "../api";

export const getAllProduct = async (page, currentPage) => {
  const response = await api.get(
    `products?limit=${page}&skip=${(currentPage - 1) * page}`
  );
  // console.log(response.data);
  return response.data.products;
};

export const searchProducts = async (query, page, currentPage) => {
  const response = await api.get(
    `products/search?q=${query}&limit=${page}&skip=${(currentPage - 1) * page}`
  );
  return response.data.products;
};
export const fetchCategories = async () => {
  const response = await api.get("/products/categories");
  return response.data;
};
