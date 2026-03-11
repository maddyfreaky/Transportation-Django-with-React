import React from "react";
import { Card, Form, Input, Button, Row, Col, message } from "antd";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";


const CreateItemGroup = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const onFinish = async (values) => {

    const payload = {
      group_name: values.groupName,
      hsn_sac: values.hsn,
    };

    try {
      await api.post("api/item-groups/", payload);

      message.success("Item Group created successfully");
      form.resetFields();
      navigate("/itemgrouplist");

    } catch (error) {
      console.error(error);
      message.error("Error saving item group");
    }
  };

  return (
    <Card
      title="Create Item Group"
      extra={
        <Button type="primary" onClick={() => navigate(-1)}>
          Back
        </Button>
      }
    >
      <Form layout="vertical" form={form} onFinish={onFinish}>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              label="Group Name"
              name="groupName"
              rules={[{ required: true, message: "Enter group name" }]}
            >
              <Input />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item label="HSN/SAC" name="hsn">
              <Input />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Save Item Group
          </Button>
        </Form.Item>

      </Form>
    </Card>
  );
};

export default CreateItemGroup;