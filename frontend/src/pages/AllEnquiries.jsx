import React, { useEffect, useState } from "react";
import { Table, Button, Card } from "antd";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const AllEnquiries = () => {

  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await api.get("api/enquiry/all/");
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
      render: (date) => {
        const d = new Date(date);
        return d.toLocaleDateString("en-GB"); // DD/MM/YY
      },
    },
    {
      title: "Action",
      render: (_, record) => (
        <Button
          type="primary"
          onClick={() =>
            navigate(`/review-enquiry/${record.id}`)
          }
        >
          Review
        </Button>
      ),
    },
  ];

  return (
    <Card title="All Enquiries">
      <Table
        columns={columns}
        dataSource={data}
        rowKey="id"
      />
    </Card>
  );
};

export default AllEnquiries;