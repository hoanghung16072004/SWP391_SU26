export interface PagedResponse<T> {
  items: T[];
  total: number;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, string>;
}
