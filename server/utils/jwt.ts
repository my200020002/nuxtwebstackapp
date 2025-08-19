import jwt, { SignOptions, VerifyOptions } from "jsonwebtoken";
import ms, { StringValue } from "ms"
import {UserDto} from "~~/server/modals/db/user"
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";
const JWT_EXPIRES_IN: StringValue = (process.env.JWT_EXPIRES_IN || "7d") as StringValue;


export const generateToken = (payload: UserDto) => {
  const options: SignOptions = {
    expiresIn: JWT_EXPIRES_IN,
    issuer: "your-app-name",
  };
 return jwt.sign(payload, JWT_SECRET as string, options)
};
export const verifyToken = (token: string): UserDto | string => {
  try {
    return jwt.verify(token, JWT_SECRET as string) as UserDto
  } catch (error) {
    throw new Error("Invalid token");
  }
};
export const decodeToken = (token: string) => {
  return jwt.decode(token)
}
