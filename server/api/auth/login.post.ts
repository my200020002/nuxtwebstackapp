import {
  LoginRequest,
  LoginRequestSchema,
} from "~~/server/modals/api/auth/LoginRequest";
import { resolverr } from "~~/server/modals/api/common/ApiError";
import { createApiResponse } from "~~/server/modals/api/common/ApiResponse";
import { User,UserDto } from "~~/server/modals/db/user";
import {generateToken} from "~~/server/utils/jwt"
export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const data = LoginRequestSchema.parse(body);

    const user: User = {
      id: 1,
      oid: 1001,
      username: "admin",
      name: "John",
      password: "123456",
      email: "john@example.com",
    };
    if(data.username!=user.username||data.password!=user.password){
      throw new Error("账号密码错误！");      
    }
    const {password,...dto}=user;
    const userDto = dto as UserDto;
    const token=  generateToken(userDto);
    return createApiResponse({
      data:{
        token,
        user:userDto
      }
    })
  } catch (error: unknown) {
    const { errorResponse, statusCode } = resolverr(error);
    setResponseStatus(event, statusCode);
    setResponseHeader(event, "Content-Type", "application/json");
    return errorResponse;
  }
});
// throw createError({
//   statusCode: 401,
//   statusMessage: 'Unauthorized',
//   message: 'Password is error'
// })
