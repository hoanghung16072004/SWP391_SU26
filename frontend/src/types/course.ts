export interface CourseSummary {
  courseId: number;
  tutorId: number;
  title: string;
  description: string;
  price: number;
}

export interface CourseDetail extends CourseSummary {
  materialsCount: number;
}
