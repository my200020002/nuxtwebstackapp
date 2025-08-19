export interface ApiResponse<T = Record<string, any>> {
  error: false;
  statusCode: 200;
  message?: string;
  timestamp?: string;
  data?: T;
}
export function createApiResponse<T>(overrides: Partial<ApiResponse<T>> = {}): ApiResponse<T> {
  return {
    error: false,
    statusCode: 200,
    timestamp: new Date().toISOString(),
    ...overrides
  };
}