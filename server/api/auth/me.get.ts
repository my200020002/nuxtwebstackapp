import { resolverr } from "~~/server/modals/api/common/ApiError";
import { ApiError } from "~~/server/modals/api/common/ApiError";
import {verifyToken } from "~~/server/utils/jwt"
import { createApiResponse } from "~~/server/modals/api/common/ApiResponse";
export default defineEventHandler(async (event) => {
  const token = event.context.token;
  try {
    if (!token) throw new ApiError(401, "未授权");
    const userDto= verifyToken(token);
    return createApiResponse({
          data:{
            token,
            user:userDto
          }
        })
  } catch (error) {
    const { errorResponse, statusCode } = resolverr(error);
    setResponseStatus(event, statusCode);
    setResponseHeader(event, "Content-Type", "application/json");
    return errorResponse;
  }

  //   try {
  //     // 验证 token 并获取用户信息
  //     const user = await verifyTokenAndGetUser(token);

  //     if (!user) {
  //       throw createError({ statusCode: 401, message: 'Token 无效' });
  //     }

  //     return { data: user };
  //   } catch (error) {
  //     throw createError({ statusCode: 401, message: 'Token 验证失败' });
  //   }
});
