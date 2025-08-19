import type { ApiResponse } from "../types"
export interface User {
  id: number;
  oid: number;
  username: string;
  name: string;
  email?: string;
}
export interface LoginRequest{
  username:string,
  password:string
}
export interface LoginResponse{
  token: string;
  user: User;
}
export type ApiResponseLogin = ApiResponse<LoginResponse>;