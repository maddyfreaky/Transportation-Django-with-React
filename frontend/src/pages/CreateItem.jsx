import { Card, Form, Input, Button, Row, Col, Select, message } from "antd";
import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
const { Option } = Select;
import api from "../api/axios";


const CreateItem = () => {
  
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [itemGroups, setItemGroups] = useState([]);

  useEffect(() => {
    fetchItemGroups();
  }, []);

  const fetchItemGroups = async () => {
    try {
      const res = await api.get("api/item-groups/");
      setItemGroups(res.data);
    } catch (error) {
      console.error(error);
    }
  };


  const onFinish = async (values) => {

    const payload = {
      item_code: values.itemCode,
      item_name: values.itemName,
      item_group: values.itemGroup,
      hsn_sac: values.hsn,
      default_uom: values.uom,
    };

    try {
      await api.post("api/items/", payload);

      message.success("Item saved successfully");
      form.resetFields();
      navigate("/itemlist");

    } catch (error) {
      console.error(error);
      message.error("Error saving item");
    }
  };

  return (
    <Card
      title="Create Item"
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
              <Input
                onChange={(e) =>
                  form.setFieldsValue({
                    itemName: e.target.value
                  })
                }
              />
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
              {/* <Select placeholder="Select group">
                <Option value="1">Group 1</Option>
                <Option value="2">Group 2</Option>
              </Select> */}
              <Select placeholder="Select Item Group">
                {itemGroups.map((group) => (
                  <Select.Option key={group.id} value={group.id}>
                    {group.group_name}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>

        </Row>

        <Row gutter={16}>

          <Col span={8}>
            <Form.Item label="HSN/SAC" name="hsn">
              {/* <Input /> */}
              <Select placeholder="HSN/SAC">
                {itemGroups.map((group) => (
                  <Select.Option key={group.id} value={group.id}>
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
                <Option value="Nos">Inch</Option>
                <Option value="Kg">mm</Option>
                <Option value="Box">cm</Option>
              </Select>
            </Form.Item>
          </Col>

        </Row>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Save Item
          </Button>
        </Form.Item>

      </Form>
    </Card>
  );
};

export default CreateItem;