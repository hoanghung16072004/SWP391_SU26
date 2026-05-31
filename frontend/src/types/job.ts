export interface JobPostSummary {
  jobPostId: number;
  subjectCode: string;
  gradeLevel: string;
  learningMethod: string;
  location: string;
  status: string;
}

export interface JobPostDetails extends JobPostSummary {
  description?: string;
}
