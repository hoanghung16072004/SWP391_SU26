import axiosClient from './axiosClient';
import { ReviewRequest } from '../../types/review';

export const reviewApi = {
  submitReview: (payload: ReviewRequest) => axiosClient.post('/reviews', payload),
  getReviewEligibility: (bookingId: number) =>
    axiosClient.get(`/bookings/${bookingId}/review-eligibility`),
};
