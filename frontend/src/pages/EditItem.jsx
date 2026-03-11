import { Card, Form, Input, Button, Row, Col, Select, message } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";
import api from "../api/axios";


const { Option } = Select;

const EditItem = () => {

  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { id } = useParams();

  const [itemGroups, setItemGroups] = useState([]);

  // Fetch Item Groups
  const fetchItemGroups = async () => {
    try {
      const res = await api.get("api/item-groups/");
      setItemGroups(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  // Fetch Item Data
  const fetchItem = async () => {
    try {
      const res = await api.get(`api/items/${id}/`);
      const data = res.data;

      form.setFieldsValue({
        itemCode: data.item_code,
        itemName: data.item_name,
        itemGroup: data.item_group,
        hsn: data.hsn_sac,
        uom: data.default_uom,
      });

    } catch (error) {
      message.error("Failed to load item");
    }
  };

  useEffect(() => {
    fetchItemGroups();
    fetchItem();
  }, []);

  // Update Item
  const onFinish = async (values) => {

    const payload = {
      item_code: values.itemCode,
      item_name: values.itemName,
      item_group: values.itemGroup,
      hsn_sac: values.hsn,
      default_uom: values.uom,
    };

    try {
      await api.put(`api/items/${id}/`, payload);

      message.success("Item updated successfully");
      navigate("/itemlist");

    } catch (error) {
      console.error(error);
      message.error("Error updating item");
    }
  };

  return (
    <Card
      title="Edit Item"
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
              label="Item Code"
              name="itemCode"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              label="Item Name"
              name="itemName"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              label="Item Group"
              name="itemGroup"
              rules={[{ required: true }]}
            >
              <Select placeholder="Select Item Group">
                {itemGroups.map((group) => (
                  <Option key={group.id} value={group.id}>
                    {group.group_name}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Col>

        </Row>

        <Row gutter={16}>

          <Col span={8}>
            <Form.Item label="HSN/SAC" name="hsn">
              {/* <Input placeholder="Enter HSN/SAC" /> */}
              <Select placeholder="HSN/SAC">
                {itemGroups.map((group) => (
                  <Select.Option key={group.id} value={group.hsn_sac}>
                    {group.hsn_sac}
                  </Select.Option>
                ))}
              </Select>              
                              
            </Form.Item>    
          </Col>

          <Col span={8}>
            <Form.Item
              label="Default UOM"
              name="uom"
              rules={[{ required: true }]}
            >
              <Select placeholder="Select UOM">
                <Option value="Nos">Nos</Option>
                <Option value="Kg">Kg</Option>
                <Option value="Box">Box</Option>
              </Select>
            </Form.Item>
          </Col>

        </Row>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Update Item
          </Button>
        </Form.Item>

      </Form>
    </Card>
  );
};

export default EditItem;