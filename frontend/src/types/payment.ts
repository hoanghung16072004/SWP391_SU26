export interface PaymentOrderRequest {
  bookingId: number;
  amount: number;
}

export interface PaymentDetails {
  paymentId: number;
  status: string;
  amount: number;
}
