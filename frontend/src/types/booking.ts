export type BookingStatus =
  | 'Pending'
  | 'Accepted'
  | 'Rejected'
  | 'Rescheduled'
  | 'Completed'
  | 'Cancelled';

export interface BookingRequest {
  tutorId: number;
  courseId?: number;
  scheduleStart: string;
  scheduleEnd: string;
  notes?: string;
}

export interface BookingDetails {
  bookingId: number;
  studentId: number;
  tutorId: number;
  status: BookingStatus;
  scheduleStart: string;
  scheduleEnd: string;
}
