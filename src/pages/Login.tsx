import { useState } from "react";
import { api, getCsrfCookie } from "../lib/apiClient";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      setError("");

      // CSRFトークン取得
      await getCsrfCookie();

      // ログイン
      await api.post("/login", {
        user_id: userId,
        password: password,
      });
      // dashboardへ遷移
      navigate("dashboard");
      console.log("ログイン成功");
    } catch (err: unknown) {
      setError("ログインに失敗しました");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 text-gray-900 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border border-gray-200">
        <h1 className="text-2xl font-bold text-center mb-6">ログイン</h1>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}

        <div className="mb-5">
          <label className="block text-sm font-medium mb-1">ユーザーID</label>
          <input
            className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-white text-gray-900
                       focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="user_id"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">パスワード</label>
          <input
            type="password"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-white text-gray-900
                       focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password"
          />
        </div>

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          ログイン
        </button>
      </div>
    </div>
  );
}
