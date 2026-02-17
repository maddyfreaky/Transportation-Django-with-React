
import React, { useState } from "react";
import { Form, Input, Button, Card, message, Row, Col } from "antd";
import { UserOutlined, MailOutlined, PhoneOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
 
 
export default function Register() {
 
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
 
  // ✅ Ant form instance (IMPORTANT)
  const [form] = Form.useForm();
 
 
  // =========================
  // Submit Handler
  // =========================
  const onFinish = async (values) => {
    try {
      setLoading(true);
 
      await api.post("api/register/", values);
 
      message.success("Registration successful!");
 
      // ✅ DO NOT reset (user navigating)
      navigate("/");
 
    } catch (err) {
 
      if (err.response?.data) {
 
        const errors = err.response.data;
 
        // ✅ show backend messages
        Object.entries(errors).forEach(([field, msgs]) => {
          message.error(`${field}: ${msgs[0]}`);
        });
 
        // ✅ reset ONLY error fields
        form.resetFields(Object.keys(errors));
      }
 
    } finally {
      setLoading(false);
    }
  };
 
 
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f0f2f5",
        flexDirection: "column",
      }}
    >
 
      <Card title="Create Account" style={{ width: 600 }}>
 
        {/* ✅ attach form instance */}
        <Form form={form} layout="vertical" onFinish={onFinish}>
 
          {/* Row 1 */}
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Username"
                name="username"
                rules={[{ required: true, message: "Enter username" }]}
              >
                <Input prefix={<UserOutlined />} />
              </Form.Item>
            </Col>
 
            <Col span={12}>
              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: "Enter email" },
                  { type: "email", message: "Invalid email" }
                ]}
              >
                <Input prefix={<MailOutlined />} />
              </Form.Item>
            </Col>
          </Row>
 
 
          {/* Row 2 Password */}
          <Row gutter={16}>
 
            <Col span={12}>
           <Form.Item
  label="Password"
  name="password"
//   extra="Min 8 chars, include A-Z, a-z, 0-9 & special character"
  rules={[
    { required: true },
    {
      pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/,
      message:
        "Password must be 8+ chars with uppercase, lowercase, number & special character",
    },
  ]}
>
  <Input.Password />
</Form.Item>
 
            </Col>
 
            <Col span={12}>
              <Form.Item
                label="Confirm Password"
                name="confirmPassword"
                dependencies={['password']}
                rules={[
                  { required: true, message: "Confirm your password" },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error("Passwords do not match"));
                    },
                  }),
                ]}
              >
                <Input.Password />
              </Form.Item>
            </Col>
 
          </Row>
 
 
          {/* Row 3 */}
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Company Name"
                name="company"
                rules={[{ required: true }]}
              >
                <Input />
              </Form.Item>
            </Col>
 
            <Col span={12}>
              <Form.Item
                label="Contact Number"
                name="contact"
                rules={[{ required: true }]}
              >
                <Input prefix={<PhoneOutlined />} />
              </Form.Item>
            </Col>
          </Row>
 
 
          {/* Row 4 */}
          <Row>
            <Col span={24}>
              <Form.Item
                label="Address"
                name="address"
                rules={[{ required: true }]}
              >
                <Input.TextArea rows={3} />
              </Form.Item>
            </Col>
          </Row>
 
 
          <Button
            type="primary"
            htmlType="submit"
            block
            loading={loading}
            style={{ backgroundColor: "#000", borderColor: "#000" }}
          >
            Register
          </Button>
 
        </Form>
      </Card>
 
 
      <div style={{ marginTop: 16 }}>
        <span>Already have an account? </span>
        <span
          style={{
            color: "black",
            cursor: "pointer",
            fontWeight: 500,
          }}
          onClick={() => navigate("/")}
        >
          Login
        </span>
      </div>
 
    </div>
  );
}
 
 