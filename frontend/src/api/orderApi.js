import api from "./axios";

export const createOrder = async (data) => {
  const res = await api.post("/order/create", data);
  return res.data;
};

export const getOrderById = async (orderId) => {
  const res = await api.get(`/order/${orderId}`);
  return res.data;
};
