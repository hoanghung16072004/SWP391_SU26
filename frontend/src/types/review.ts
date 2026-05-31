export interface ReviewRequest {
  bookingId: number;
  tutorId: number;
  rating: number;
  comment: string;
}

export interface ReviewSummary {
  reviewId: number;
  studentId: number;
  rating: number;
  comment: string;
}
