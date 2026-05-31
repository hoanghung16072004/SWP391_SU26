import axiosClient from './axiosClient';
import { PaymentOrderRequest } from '../../types/payment';

export const paymentApi = {
  createPaymentOrder: (payload: PaymentOrderRequest) => axiosClient.post('/payments/create', payload),
  getPayment: (paymentId: number) => axiosClient.get(`/payments/${paymentId}`),
  listUserPayments: (userId: number, page?: number, pageSize?: number) =>
    axiosClient.get(`/users/${userId}/payments`, { params: { page, pageSize } }),
};
