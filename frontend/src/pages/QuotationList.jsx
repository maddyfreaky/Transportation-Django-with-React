import React, { useEffect, useState } from "react";
import { Button, Card, Table, Modal, Descriptions, Tag,List ,Input,   Popconfirm,message } from "antd";
import { useNavigate } from "react-router-dom";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import api from "../api/axios";


const QuotationList = () => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  // const pageSize = 5;
  // const [pageSize, setPageSize] = useState(5);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedQuotation, setSelectedQuotation] = useState(null);

  const filteredData = data.filter((item) =>
  item.quotation_id?.toString().includes(searchText) ||
  item.vendor_name?.toLowerCase().includes(searchText.toLowerCase()) ||
  // item.expiry_date?.toLocaleDateString().includes(searchText.toLocaleDateString()) ||
  item.amount?.toString().includes(searchText)
);
  const totalRecords = filteredData.length;

  // const handlePageSizeChange = (current, size) => {
  //   if (size === "All") {
  //     setPageSize(totalRecords);
  //   } else {
  //     setPageSize(Number(size));
  //   }
  // };

  // Fetch all quotations
  const fetchQuotations = async () => {
      setLoading(true);
      try {
        const response = await api.get(
          "api/quotations/"
        );
        setData(response.data);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };
    const handleDelete = async (id) => {
    try {
      await api.delete(`api/quotations/${id}/`);
      message.success("Quotation deleted successfully");
      setData((prevData) => prevData.filter((item) => item.id !== id));
      // fetchQuotations(); // refresh table
    } catch (error) {
      message.error("Failed to delete quotation");
    }
  };

  // Fetch single quotation details
  const fetchQuotationDetail = async (id) => {
    try {
      const response = await api.get(
        `api/quotations/${id}/`
      );
      setSelectedQuotation(response.data);
      setIsModalOpen(true);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchQuotations();
  }, []);

  const columns = [
    {
      title: "Quotation No",
      dataIndex: "quotation_id", 
      key: "quotation_id",
      render: (text) => <Tag color="blue">{text}</Tag>,
    },
      {
    title: "Vendor Name",
    dataIndex: "vendor_name",
    key: "vendor_name",
    },
    {
      title: "Expiry Date",
      dataIndex: "expiry_date",
      key: "expiry_date",
      render: (text) => new Date(text).toLocaleDateString(),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (amount) => (
        <Tag color="green">
          ₹ {Number(amount).toLocaleString()}
        </Tag>
      ),
    },

    
    {
  title: "Action",
  key: "action",
  render: (_, record) => (
    <div
      style={{ display: "flex", gap: 16 }}
      onClick={(e) => e.stopPropagation()}   // ✅ STOP row click here
    >
      {/* Edit */}
      <EditOutlined
        style={{ color: "#1890ff", fontSize: 18, cursor: "pointer" }}
        onClick={() => navigate(`/Quotation/edit/${record.id}`)}
      />

      {/* Delete */}
      <Popconfirm
        title="Are you sure to delete this quotation?"
        onConfirm={() => handleDelete(record.id)}
        okText="Yes"
        cancelText="No"
      >
        <DeleteOutlined
          style={{ color: "red", fontSize: 18, cursor: "pointer" }}
        />
      </Popconfirm>
    </div>
  ),
}
  ];

  return (
    <>
      <Card
        title="Quotation"
        extra={
          <Button
            type="primary"
            // style={{ backgroundColor: "black", borderColor: "black" }}
            onClick={() => navigate("/createquotation")}
          >
            Create
          </Button>
        }

      >
          <Input
            placeholder="Search"
            allowClear
            style={{ marginBottom: 16, width: 300 }}
            onChange={(e) => setSearchText(e.target.value)}
          />

        <Table
          columns={columns}
          dataSource={filteredData}
          rowKey="id"
          loading={loading}
          bordered
          size="small"

          // pagination={{
          //   pageSize: pageSize,
          //   showTotal: (total) => `Total ${total} quotations`,
          //   showSizeChanger: true,
          //   pageSizeOptions: ["5", "10", "20", "All"],
          //   position: ["bottomRight"],
          //   onShowSizeChange: handlePageSizeChange,
          // }}

          // pagination={{
          //   pageSize: pageSize,
          //   showTotal: (total) => `Total ${total} quotations`,
          //   showSizeChanger: true,
          //   // pageSizeOptions: ["5", "10", "20", "All"],
          //   pageSizeOptions: ["5", "10", "20", String("All")],
          //   showLessItems: true,
          //   position: ["bottomRight"],
          //   onShowSizeChange: (current, size) => {
          //     if (size === "All") {
          //       setPageSize(filteredData.length); // show all rows
          //     } else {
          //       setPageSize(Number(size));
          //     }
          //   },
          // }}
          pagination={{
            defaultPageSize:5,
            // pageSize:1,
            showTotal: (total) => `Total ${total} quotations`,
            showSizeChanger: true,
            pageSizeOptions: ["5", "10", "20"],
            showLessItems: true,
            // simple: filteredData.length <= pageSize,
          //   itemRender: (page, type, originalElement) => {
          //     if (filteredData.length <= pageSize && type === "page") {
          //       return null; // hide page numbers if only 1 page
          //     }
          //     return originalElement;
          //   }, // hides 1,2,3 when only one page
          }}
          onRow={(record) => ({
            onClick: () => fetchQuotationDetail(record.id),
          })}
          rowClassName={() => "quotation-row"}
        />
      </Card>

      <Modal
      title={
        <div style={{ fontSize: "18px", fontWeight: 600 }}>
          📄 Quotation Details
        </div>
      }
      open={isModalOpen}
      onCancel={() => setIsModalOpen(false)}
      footer={[
        <Button
          key="close"
          type="primary"
          onClick={() => setIsModalOpen(false)}
        >
          Close
        </Button>,
      ]}
      width={750}
      centered
    >
      {selectedQuotation && (
        <Descriptions
          bordered
          column={2}
          size="middle"
          labelStyle={{ fontWeight: 600, width: "160px",backgroundColor: "#d3d2d2" }}
          contentStyle={{ backgroundColor: "#ffffff" }}
        >
          <Descriptions.Item label="Quotation No">
            <Tag color="blue">{selectedQuotation.quotation_id}</Tag>
          </Descriptions.Item>

          <Descriptions.Item label="Created By">
            {selectedQuotation.created_by}
          </Descriptions.Item>

          <Descriptions.Item label="Created At">
            {new Date(selectedQuotation.created_at).toLocaleString()}
          </Descriptions.Item>

          <Descriptions.Item label="Vendor Name">
            {selectedQuotation.vendor_name}
          </Descriptions.Item>

          <Descriptions.Item label="Quotation Date">
            {new Date(selectedQuotation.date).toLocaleDateString()}
          </Descriptions.Item>

          <Descriptions.Item label="Expiry Date">
            {new Date(selectedQuotation.expiry_date).toLocaleDateString()}
          </Descriptions.Item>

          <Descriptions.Item label="Amount">
            <Tag color="green" style={{ fontSize: "14px" }}>
              ₹ {Number(selectedQuotation.amount).toLocaleString()}
            </Tag>
          </Descriptions.Item>

          <Descriptions.Item label="Item">
            {selectedQuotation.item}
          </Descriptions.Item>

          <Descriptions.Item label="Rate">
            ₹ {Number(selectedQuotation.rate).toLocaleString()}
          </Descriptions.Item>

          <Descriptions.Item label="Unit">
            {selectedQuotation.unit_of_measure}
          </Descriptions.Item>
        </Descriptions>
      )}
    </Modal>
    </>
  );
};

export default QuotationList;