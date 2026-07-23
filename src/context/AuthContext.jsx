import { createContext, useEffect, useMemo, useState } from "react";
import { login as loginApi, register as registerApi, getProfile } from "../services/auth";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  const fetchProfile = async () => {
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const response = await getProfile();
      setUser(response);
    } catch (error) {
      logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const login = async (credentials) => {
    const response = await loginApi(credentials);
    const authToken = response.access || response.token || (response.data && response.data.token) || response;
    const tokenValue = typeof authToken === 'string' ? authToken : (authToken && authToken.access) ? authToken.access : null;
    if (tokenValue) {
      localStorage.setItem("token", tokenValue);
      setToken(tokenValue);
      await fetchProfile();
    }
    return response;
  };

  const register = async (userData) => {
    // First create the user
    await registerApi(userData);
    // Then login with email and password (backend TokenObtainPairView requires email, not username)
    const loginResp = await loginApi({ email: userData.email, password: userData.password });
    // loginResp for JWT returns {access, refresh}
    const authToken = loginResp.access || loginResp.token || (loginResp.data && loginResp.data.access);
    const tokenValue = typeof authToken === 'string' ? authToken : (authToken && authToken.access) ? authToken.access : null;
    if (tokenValue) {
      localStorage.setItem("token", tokenValue);
      setToken(tokenValue);
      await fetchProfile();
    }
    return loginResp;
  };

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      isAuthenticated: Boolean(token),
      login,
      logout,
      register,
    }),
    [token, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
