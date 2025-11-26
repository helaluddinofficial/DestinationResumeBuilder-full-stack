import { createContext, useContext, useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";


export const UserContext = createContext();

export const useUser = () => useContext(UserContext);

const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // ✅ Start as true (fetching user)

  useEffect(() => {
    const accessToken = localStorage.getItem("token");
    if (!accessToken) {
      setLoading(false);
      return;
    }

    // configure axios to include saved token for subsequent requests
    axiosInstance.defaults.headers.common.Authorization = `Bearer ${accessToken}`;

    const fetchUser = async () => {
      try {
        const response = await axiosInstance.get(API_PATHS.AUTH.GET_PROFILE);
        setUser(response.data);
      } catch (error) {
        console.error("Error encountered:", error);
        clearUser();
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []); // ✅ Empty dependency array to run only once

  const updateUser = (userData) => {
    setUser(userData);
    if (userData?.token) {
      localStorage.setItem("token", userData.token);
      axiosInstance.defaults.headers.common.Authorization = `Bearer ${userData.token}`;
    }
    setLoading(false);
  };

  const clearUser = () => {
    localStorage.removeItem("token");
    setUser(null);
    setLoading(false)
    if (axiosInstance.defaults && axiosInstance.defaults.headers && axiosInstance.defaults.headers.common) {
      delete axiosInstance.defaults.headers.common.Authorization;
    }
  };

  return (
    <UserContext.Provider value={{ user, updateUser, clearUser, loading }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
