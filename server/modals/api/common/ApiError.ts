import { z } from "zod";

export interface ApiErrorInterface extends Error {
  statusCode?: number;
  data?: Record<string, any>;
}

export class ApiError extends Error implements ApiErrorInterface {
  statusCode?: number;
  data?: Record<string, any>;

  constructor( statusCode: number,message?: string, data?: Record<string, any>) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.data = data;
    
    // 保持正确的原型链
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}


// export interface ApiError extends Error {
//   statusCode?: ErrorCode;
//   data?: Record<string, any>;
// }

export interface ErrorResponse {
  error: true;
  statusCode: number;
  message: string;
  timestamp?: string;
  path?: string;
  data?: Record<string, any>;
}

export interface ResolveError {
  errorResponse?: ErrorResponse;
  statusCode?: number;
}

const VALID_STATUS_CODES: number[] = [400, 401, 403, 404, 500, 502, 503];

export const resolverr = (error: unknown): ResolveError => {
  const apiError: ApiError =
    error instanceof Error ? error : new ApiError(400,String(error));

  const statusCode: number =
    apiError.statusCode && VALID_STATUS_CODES.includes(apiError.statusCode)
      ? apiError.statusCode
      : error instanceof z.ZodError
      ? 400 
      : 500 ;

  const errorResponse: ErrorResponse = {
    error: true,
    statusCode,
    message: apiError.message || "Internal server error",
    timestamp: new Date().toISOString(),
  };

  if (apiError.data) {
    errorResponse.data = apiError.data;
  }

  return { errorResponse, statusCode };
};
