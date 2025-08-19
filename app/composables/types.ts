export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  error: any|null;
  data?: T | null;
}
