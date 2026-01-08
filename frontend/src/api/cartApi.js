import api from "./axios";

export const addToCart = async (userId, productId) => {
  return api.post("/cart/add", {
    userId,
    productId,
  });
};

export const getCart = async (userId) => {
  const res = await api.get(`/cart/${userId}`);
  return res.data;
};

export const removeFromCart = async (userId, productId) => {
  return api.delete("/cart/remove", {
    data: { userId, productId },
  });
};
