import {logger} from '../utils/logger';
export default defineEventHandler((event) => {
  const ip = event.context.realip;
  const method = event.node.req.method;
  const url = getRequestURL(event);
  const timestamp = new Date().toISOString();
  logger.info(`[${timestamp}] ${ip} ${method} ${url}`);
});
