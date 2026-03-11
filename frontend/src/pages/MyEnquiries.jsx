import React, { useEffect, useState } from "react";
import { Table, Card } from "antd";
import api from "../api/axios";

const MyEnquiries = () => {

  const [data, setData] = useState([]);

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const fetchEnquiries = async () => {
    const res = await api.get("api/enquiry/my-enquiries/");
    setData(res.data);
  };

  const columns = [
    {
      title: "Enquiry Number",
      dataIndex: "enquiry_number",
    },
    {
      title: "Service Request",
      dataIndex: "service",
    },
    {
      title: "Nature of Shipment",
      dataIndex: "nature",
    },
    {
      title: "Mode of Transport",
      dataIndex: "transport",
    },
    {
      title: "Status",
      dataIndex: "status",
    },
    {
      title: "Created At",
      dataIndex: "created_at",
    },
  ];

  return (
    <Card title="My Enquiries">
      <Table
        columns={columns}
        dataSource={data}
        rowKey="id"
      />
    </Card>
  );
};

export default MyEnquiries;