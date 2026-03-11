import React, { useEffect } from "react";
import { Form, Card, Select, Button } from "antd";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import EnquiryForm from "./EnquiryForm";

const { Option } = Select;

const ReviewEnquiry = () => {

  const { id } = useParams();
  const [form] = Form.useForm();

  useEffect(() => {
    loadEnquiry();
  }, []);

 const loadEnquiry = async () => {

  const res = await api.get(`api/enquiry/${id}/`);
  const data = res.data;
  const shipping = data.shipping_info || {};

  const routing = (data.routing || []).map((r) => ({
    loading: r.loading,
    discharge: r.discharge
  }));

  const baseFields = {

    service: data.service,
    nature: data.nature,
    transport: data.transport,

    contactName: data.contact_name,
    jobTitle: data.job_title,
    organization: data.organization,
    mobile: data.mobile,
    email: data.email,
    whatsapp: data.whatsapp,
    city: data.city,

    placeOfReceipt: shipping.place_of_receipt,
    incoterms: shipping.incoterms,
    pickupCFS: shipping.pickup_cfs,
    consigneeCategory: shipping.consignee_category,
    clearanceType: shipping.clearance_type,
    airlineName: shipping.airline_name,
    linerName: shipping.liner_name,

    pickupLocation: shipping.pickup_location,
    pickupZip: shipping.pickup_zip,
    pickupAddress: shipping.pickup_address,
    pickupContact: shipping.pickup_contact,

    deliveryLocation: shipping.delivery_location,
    deliveryZip: shipping.delivery_zip,
    deliveryAddress: shipping.delivery_address,
    deliveryContact: shipping.delivery_contact,

    cargo: (data.cargo || []).map((c) => ({
      commodity: c.commodity,
      cargoType: c.cargo_type,
      packages: c.packages,
      packingType: c.packing_type,
      noOfContainer: c.no_of_container,
      containerType: c.container_type,
      gross: c.gross,
      net: c.net,
      dimensionUnit: c.dimension_unit,
      length: c.length,
      breadth: c.breadth,
      height: c.height,
      volume: c.volume,
      remarks: c.remarks
    }))
  };

  form.setFieldsValue(baseFields);

  setTimeout(() => {

    if (data.transport === "air") {
      form.setFieldValue("airports", routing.length ? routing : [{}]);
    } else {
      form.setFieldValue("ports", routing.length ? routing : [{}]);
    }

  }, 100);

};


  const onFinish = async (values) => {
    await api.put(`api/enquiries/${id}/`, values);
  };

  return (
    <Form form={form} layout="vertical" onFinish={onFinish}>

      {/* Enquiry Form without Submit */}
      <EnquiryForm form={form} hideSubmit />

      {/* Additional Fields */}
      <Card title="Review Details" style={{ marginBottom: 20 }}>

        <Form.Item name="item" label="Item">
          <Select>
            <Option value="item1">Item 1</Option>
            <Option value="item2">Item 2</Option>
          </Select>
        </Form.Item>

        <Form.Item name="quotation" label="Quotation">
          <Select>
            <Option value="quote1">Quotation 1</Option>
            <Option value="quote2">Quotation 2</Option>
          </Select>
        </Form.Item>

        <Button type="primary" htmlType="submit">
          Submit for Confirmation
        </Button>

      </Card>

    </Form>
  );
};

export default ReviewEnquiry;