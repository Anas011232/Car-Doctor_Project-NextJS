"use client";

import { Card, Avatar, Spin, Button, Typography } from "antd";
import { UserOutlined, LogoutOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import api from "@/services/api";
import { useRouter } from "next/navigation";

const { Title, Text } = Typography;

export default function ProfilePage() {
  const { accessToken, logout } = useAuth();
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    if (!accessToken) return;

    const fetchProfile = async () => {
      try {
        const res = await api.get("/api/auth/profile");
        setUser(res.data);
      } catch (err) {
        console.log(err.response?.data || err);
      }
    };

    fetchProfile();
  }, [accessToken]);

  if (!accessToken)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Text>Please login to view your profile</Text>
      </div>
    );

  if (!user)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spin size="large" />
      </div>
    );

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-200">
      <Card
        variant="borderless"
        style={{
          width: 420,
          borderRadius: 18,
          boxShadow: "0 20px 50px rgba(0,0,0,.12)",
          textAlign: "center",
        }}
      >
        <Avatar
          size={96}
          icon={<UserOutlined />}
          style={{ marginBottom: 16 }}
        />

        <Title level={3} style={{ marginBottom: 4 }}>
          {user.name}
        </Title>

        <Text type="secondary">{user.email}</Text>

        <div style={{ marginTop: 30 }}>
          <Button
            danger
            icon={<LogoutOutlined />}
            onClick={handleLogout}
            style={{ borderRadius: 10 }}
          >
            Logout
          </Button>
        </div>
      </Card>
    </div>
  );
}