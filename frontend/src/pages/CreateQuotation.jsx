import React, { useEffect } from "react";
import { Card, Form, Input, DatePicker, Button, Select, Row, Col, message } from "antd";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const { Option } = Select;

const CreateQuotation = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const fetchNextId = async () => {
    try {
      const response = await api.get("api/quotations/next-id/");

      form.setFieldsValue({
        quotationId: response.data.quotation_id,
      });

    } catch (error) {
      console.error("Error fetching quotation ID", error);
    }
  };

  useEffect(() => {
    fetchNextId();
  }, []);

  const onFinish = async (values) => {
    const payload = {
      quotation: values.quotationNumber,
      vendor_name: values.vendorName,
      date: values.date.format("YYYY-MM-DD"),
      expiry_date: values.expireDate.format("YYYY-MM-DD"),
      amount: values.amount?.toString(),
      rate: values.rate?.toString(),
      item: values.item,
      unit_of_measure: values.uom,
    };

    try {
      const response = await api.post("api/quotations/", payload);

      const generatedId = response.data.quotation_id;

      message.success("Quotation saved successfully!");

      form.resetFields();

      form.setFieldsValue({
        quotationId: generatedId,
      });

    } catch (error) {
      console.log("ERROR RESPONSE:", error.response?.data);
      message.error("Error saving quotation");
    }
  };

  return (
    <Card
      title="Create Quotation"
      extra={
        <Button type="primary" onClick={() => navigate(-1)}>
          Back
        </Button>
      }
    >
      <Form layout="vertical" form={form} onFinish={onFinish}>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item label="Quotation ID" name="quotationId">
              <Input disabled />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              label="Vendor Name"
              name="vendorName"
              rules={[{ required: true, message: "Please enter vendor name" }]}
            >
              <Input />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              label="Date"
              name="date"
              rules={[{ required: true, message: "Please select date" }]}
            >
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              label="Expire Date"
              name="expireDate"
              rules={[{ required: true, message: "Please select expiry date" }]}
            >
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              label="Item"
              name="item"
              rules={[{ required: true, message: "Please select item" }]}
            >
              <Select placeholder="Select Item">
                <Option value="item1">Item 1</Option>
                <Option value="item2">Item 2</Option>
              </Select>
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              label="Unit of Measure"
              name="uom"
              rules={[{ required: true, message: "Please select unit" }]}
            >
              <Select placeholder="Select Unit">
                <Option value="inch">inch</Option>
                <Option value="mm">mm</Option>
                <Option value="cm">cm</Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              label="Rate"
              name="rate"
              rules={[{ required: true, message: "Please enter rate" }]}
            >
              <Input type="number" />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              label="Amount"
              name="amount"
              rules={[{ required: true, message: "Please enter amount" }]}
            >
              <Input type="number" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Save Quotation
          </Button>
        </Form.Item>

      </Form>
    </Card>
  );
};

export default CreateQuotation;