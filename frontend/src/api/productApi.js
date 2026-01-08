import api from "./axios";

export const getAllProducts = async (params = {}) => {
  const { page = 1, limit = 8, search = '', sortBy = 'createdAt', sortOrder = 'desc' } = params;
  const queryParams = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
    search,
    sortBy,
    sortOrder
  });
  const res = await api.get(`/products/get-all-products?${queryParams}`);
  return res.data;
};

export const getProductById = async (productId) => {
  const res = await api.get(`/products/${productId}`);
  return res.data;
};
