"use client";

import { Form, Input, Button, message } from "antd";
import { useRouter } from "next/navigation";


export default function RegisterPage() {
  const router = useRouter();

  const onFinish = async (values) => {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    const data = await res.json();

    if (!res.ok) {
      message.error(data.message);
      return;
    }

    message.success("Registration success");
    router.push("/login");
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto" }}>
      <h2>Register</h2>

      <Form onFinish={onFinish} layout="vertical">
        <Form.Item name="name" label="Name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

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
          Register
        </Button>
      </Form>
    </div>
  );
}