export default defineNuxtRouteMiddleware(to => {
  if (to.meta.allowanonymous) return;
   const auth = useAuth()
  // console.log(auth.user.value.id);
  
  // 如果路由需要认证且用户未登录
  if (to.meta.requiresAuth && !auth.isAuthenticated.value) {
    return navigateTo(`/`)
  }
}
)