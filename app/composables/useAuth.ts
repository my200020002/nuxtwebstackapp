import type { User, LoginRequest, ApiResponseLogin } from "./useAuth/types";

export default () => {
  const user = useState<User>("user", () => ({
    id: 0,
    oid: 0,
    username: "",
    name: "",
  }));
  const token = useState<string>(
    "token",
    () => localStorage.getItem("token") || ""
  );
  const isInitialized = ref(false);
  const initPromise = ref<Promise<void> | null>(null);
  const isAuthenticated = useState<boolean>("isAuthenticated", () => false);

  const loading = ref<boolean>(false);
  const setUser = (userData: User | null) => {
    if (userData) {
      user.value = userData;
      isAuthenticated.value = true;
    } else {
      user.value = {
        id: 0,
        oid: 0,
        username: "",
        name: "",
      };
      isAuthenticated.value = false;
    }
  };
  const setToken = (authToken: string) => {
    token.value = authToken;
    if (authToken) {
      localStorage.setItem("token", authToken);
    } else {
      localStorage.removeItem("token");
    }
  };
  const verifyToken = async () => {
    if (!token.value) {
      logout();
      return false;
    }
    try {
      const response = await $fetch<ApiResponseLogin>("/api/auth/me", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token.value}`,
        },
      });
      if (response.data?.user && response.data?.token) {
        setUser(response.data.user);
        setToken(response.data.token);
        return true;
      } else {
        logout();
        return false;
      }
    } catch (error) {
      logout();
      return false;
    }
  };

  const login = async (credentials: LoginRequest) => {
    loading.value = true;
    try {
      const response = await $fetch<ApiResponseLogin>("/api/auth/login", {
        method: "POST",
        body: credentials,
      });

      if (response.data?.user && response.data?.token) {
        setUser(response.data.user);
        setToken(response.data.token);
        return response;
      } else {
        response.error = true;
        response.message = "登录响应数据不完整";
        return response;
      }
    } catch (error: any) {
      const response: ApiResponseLogin = {
        statusCode: 500,
        message: error.data?.message || "登录失败",
        error: true,
      };
      return response;
    } finally {
      loading.value = false;
    }
  };
  const logout = () => {
    setUser(null);
    setToken("");
  };
  const initAuth = async () => {
    if (isInitialized.value) return;

    if (initPromise.value) {
      // 如果正在初始化，等待完成
      return initPromise.value;
    }

    initPromise.value = (async () => {
      if (token.value) {
        await verifyToken();
      }
      isInitialized.value = true;
    })();

    return initPromise.value;
  };
  const ensureInitialized = async () => {
    if (isInitialized.value) return;
    return initAuth();
  };
  return {
    user,
    token,
    isAuthenticated,
    loading,
    login,
    logout,
    initAuth,
    verifyToken,
    ensureInitialized,
  };
};
