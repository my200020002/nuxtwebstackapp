import ipaddr from "ipaddr.js";

function getClientIp(clientIp: string | null) {
  try {
    if (clientIp == null) return null;
    if (clientIp === "::1") return "127.0.0.1";
    const parsedIp = ipaddr.parse(clientIp);
    if (parsedIp.kind() === "ipv6") {
      const ipv6 = ipaddr.IPv6.parse(clientIp);
      return ipv6.toIPv4Address().toString();
    }
    return clientIp;
  } catch (error) {
    return null;
  }
}

export default defineEventHandler((event) => {
  const token = getHeader(event, "authorization")?.replace("Bearer ", "");
  if (token) {
    // 将 token 存储在 event 上，方便后续使用
    event.context.token = token;
  }
  const xrealip = getHeader(event, "x-real-ip");
  const xForwardedFor = getHeader(event, "x-forwarded-for");
  let clientIp = xrealip
    ? xForwardedFor
      ? xForwardedFor.split(",")[0].trim()
      : null
    : null;
  clientIp=getClientIp(clientIp)
  event.context.realip = clientIp;
});
