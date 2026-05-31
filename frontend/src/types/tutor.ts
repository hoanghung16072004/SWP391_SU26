export interface TutorSummary {
  tutorId: number;
  fullName: string;
  subjects: string[];
  pricePerHour: number;
  ratingAverage: number;
  verificationStatus: string;
}

export interface TutorProfile extends TutorSummary {
  bio: string;
  reviewsCount: number;
}
