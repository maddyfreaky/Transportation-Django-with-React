import React, { useEffect } from "react";
import {
  Card,
  Form,
  Input,
  DatePicker,
  Button,
  Select,
  Row,
  Col,
  message,
} from "antd";
import { useNavigate, useParams } from "react-router-dom";
import dayjs from "dayjs";
import api from "../api/axios";

const { Option } = Select;

const EditQuotation = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { id } = useParams();

  /* ---------- Fetch quotation ---------- */

  const fetchQuotation = async () => {
    try {
      const response = await api.get(`api/quotations/${id}/`);

      const data = response.data;

      form.setFieldsValue({
        quotationId: data.quotation_id,
        vendorName: data.vendor_name,
        date: dayjs(data.date),
        expireDate: dayjs(data.expiry_date),
        item: data.item,
        uom: data.unit_of_measure,
        rate: data.rate,
        amount: data.amount,
      });

    } catch (error) {
      console.error(error);
      message.error("Failed to load quotation");
    }
  };

  useEffect(() => {
    fetchQuotation();
  }, []);

  /* ---------- Update quotation ---------- */

  const onFinish = async (values) => {

    const payload = {
      vendor_name: values.vendorName,
      date: values.date.format("YYYY-MM-DD"),
      expiry_date: values.expireDate.format("YYYY-MM-DD"),
      amount: values.amount?.toString(),
      rate: values.rate?.toString(),
      item: values.item,
      unit_of_measure: values.uom,
    };

    try {
      await api.put(`api/quotations/${id}/`, payload);

      message.success("Quotation updated successfully");

      navigate("/quotationlist");

    } catch (error) {
      console.log("ERROR RESPONSE:", error.response?.data);
      message.error("Failed to update quotation");
    }
  };

  return (
    <Card
      title="Edit Quotation"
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
              rules={[{ required: true, message: "Select date" }]}
            >
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              label="Expire Date"
              name="expireDate"
              rules={[{ required: true, message: "Select expiry date" }]}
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
              rules={[{ required: true }]}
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
              rules={[{ required: true }]}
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
              rules={[{ required: true }]}
            >
              <Input type="number" />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              label="Amount"
              name="amount"
              rules={[{ required: true }]}
            >
              <Input type="number" />
            </Form.Item>
          </Col>

        </Row>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Update Quotation
          </Button>
        </Form.Item>

      </Form>
    </Card>
  );
};

export default EditQuotation;