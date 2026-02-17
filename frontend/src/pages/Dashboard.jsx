import { useEffect, useState } from "react";
import api from "../api/axios";
import { Button } from "antd";

export default function Dashboard() {
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/me/")
      .then((res) => {
        setUsername(res.data.username);
        setLoading(false);
      })
      .catch(() => {
        // Auth failed → redirect
        window.location.href = "/";
      });
  }, []);

  const logout = async () => {
  try {
    await api.post("/logout/");
  } finally {
    sessionStorage.setItem("logged_out", "true"); // 🔥 ADD THIS
    window.location.href = "/";
  }
};

  if (loading) {
    return <p style={{ padding: 40 }}>Loading...</p>;
  }

  return (
    <div style={{ padding: 40 }}>
      <h2>Welcome {username} 👋</h2>
      <Button type="primary" danger onClick={logout}>
        Logout
      </Button>
    </div>
  );
}

