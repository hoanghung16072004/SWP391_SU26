import axiosClient from './axiosClient';
import { BookingDetails, BookingRequest } from '../../types/booking';

export const bookingApi = {
  createBooking: (payload: BookingRequest) => axiosClient.post('/bookings', payload),
  getBooking: (bookingId: number) => axiosClient.get<BookingDetails>(`/bookings/${bookingId}`),
  listBookings: (params?: Record<string, string | number>) =>
    axiosClient.get('/bookings', { params }),
  updateBookingStatus: (bookingId: number, status: string) =>
    axiosClient.put(`/bookings/${bookingId}/status`, { status }),
  rescheduleBooking: (bookingId: number, payload: { scheduleStart: string; scheduleEnd: string }) =>
    axiosClient.put(`/bookings/${bookingId}/reschedule`, payload),
  deleteBooking: (bookingId: number) => axiosClient.delete(`/bookings/${bookingId}`),
};
