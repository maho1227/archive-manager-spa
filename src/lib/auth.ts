import { api, getCsrfCookie } from "./apiClient";

export const login = async (user_id: string, password: string) => {
  await getCsrfCookie();

  const res = await api.post("http://localhost:5173/api/login", {
    user_id,
    password,
  });

  return res.data;
};

export const fetchUser = async () => {
  const res = await api.get("/api/user");
  return res.data;
};

export const logout = async () => {
  await api.post("/logout");
};
