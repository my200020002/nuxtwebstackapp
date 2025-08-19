export interface User {
  id: number;
  oid: number;
  username: string;
  name: string;
  password: string;
  email?: string;
}
export interface UserDto {
  id: number;
  oid: number;
  username: string;
  name: string;
  email?: string;
}
