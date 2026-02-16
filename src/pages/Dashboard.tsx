import { useEffect, useState } from "react";
// import { api } from "../lib/apiClient";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  // type User = {
  //   id: number,
  //   user_id: string,
  // };
  // const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        // ログイン中のユーザー情報を取得
        // const res = await api.get("/api/user");
        // setUser(res.data);
        console.log("apu requetst")
      } catch (err) {
        console.error("認証エラー", err);
        navigate("/"); // 未ログインならログイン画面へ戻す
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) {
    return <div className="p-10 text-xl">読み込み中...</div>;
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Loggin is succeeded</h1>

      <div className="p-4 bg-white shadow rounded">
        <p className="text-lg font-semibold">ログイン中のユーザー</p>
        {/* <p className="mt-2 text-gray-700">{user?.user_id}</p> */}
      </div>
    </div>
  );
}
