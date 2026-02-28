"use client";
import api from "@/services/api";
import { setAccessToken } from "@/services/api";
import { useAuth } from "@/context/AuthContext";
import { Form, Input, Button, message } from "antd";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const onFinish = async (values) => {
    try {
      const res = await api.post("/api/auth/login", values);
      const token = res.data.accessToken;

      login(token); // AuthContext এ save হচ্ছে + Axios এ set হচ্ছে
      message.success("Login success");
      router.push("/profile");
    } catch (err) {
      message.error(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto" }}>
      <h2>Login</h2>
      <Form onFinish={onFinish} layout="vertical">
        <Form.Item name="email" label="Email" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item
          name="password"
          label="Password"
          rules={[{ required: true }]}
        >
          <Input.Password />
        </Form.Item>

        <Button htmlType="submit" type="primary" block>
          Login
        </Button>
      </Form>
    </div>
  );
}