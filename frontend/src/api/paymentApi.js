import api from "./axios";

export const createPaymentIntent = async (data) => {
  const res = await api.post("/payment/create-payment-intent", data);
  return res.data;
};

export const getPaymentStatus = async (paymentIntentId) => {
  const res = await api.get(`/payment/status/${paymentIntentId}`);
  return res.data;
};
