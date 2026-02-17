import React from "react";
import { Form, Input, Button, Card, message } from "antd";
import { MailOutlined, LockOutlined } from "@ant-design/icons";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";  


export default function Login() {

  const navigate = useNavigate()
  const [messageApi, contextHolder] = message.useMessage();

  const onFinish = async (values) => {
    try {
      await api.post("/login/", values);

      messageApi.success("Successfully logged in ✅");

      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1000);
    } catch {
      messageApi.error("Email or password is wrong ❌");
    }
  };

  return (
    <>
      {contextHolder}
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#f5f5f5",
          flexDirection: "column",
        }}
      >
        <Card title="Login" style={{ width: 400 }}>
          <Form layout="vertical" onFinish={onFinish}>
            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Please enter email" },
                { type: "email", message: "Enter a valid email" },
              ]}
            >
              <Input prefix={<MailOutlined />}
              placeholder="Enter your email" />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[
                { required: true, message: "Please enter password" },
              ]}
            >
              <Input.Password prefix={<LockOutlined />}
              placeholder="Enter your password" />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              block
              style={{ backgroundColor: "#000", borderColor: "#000" }}
            >
              Login
            </Button>
          </Form>
          
        </Card>

        <div style={{ marginTop: 16 }}>
      <span>Don't have an account? </span>
      <span
        style={{
          color: "black",
          cursor: "pointer",
          fontWeight: 500,
        }}
        onClick={() => navigate("/register")}
      >
        Signup
      </span>
    </div>
      </div>
      
    </>
  );
}
