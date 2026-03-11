import React, { useEffect, useState } from "react";
import { Button, Card, Table, Input, Popconfirm, Tag, message } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";


const ItemList = () => {

  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [searchText, setSearchText] = useState("");

  const fetchItems = async () => {
    try {
      const res = await api.get("api/items/");
      setData(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`api/items/${id}/`);
      message.success("Item deleted");
      fetchItems();
    } catch {
      message.error("Delete failed");
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const filteredData = data.filter((item) =>
    // item.item_name?.toLowerCase().includes(searchText.toLowerCase())
    item.item_code?.toLowerCase().includes(searchText.toLowerCase())
  );

  const columns = [
    {
      title: "Item Code",
      dataIndex: "item_code",
      key: "item_code",
      render: (text) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: "Item Name",
      dataIndex: "item_name",
      key: "item_name",
    },
    {
      title: "Item Group",
      dataIndex: "item_group_name",
      key: "item_group_name",
    },
    {
      title: "HSN/SAC",
      dataIndex: "hsn_sac",
      key: "hsn_sac",
    },
    {
      title: "UOM",
      dataIndex: "default_uom",
      key: "default_uom",
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <div style={{ display: "flex", gap: 16 }}>
          <EditOutlined
            style={{ color: "#1890ff", fontSize: 18 }}
            onClick={() => navigate(`/Item/edit/${record.id}`)}

          />

          <Popconfirm
            title="Delete this item?"
            onConfirm={() => handleDelete(record.id)}
          >
            <DeleteOutlined style={{ color: "red", fontSize: 18 }} />
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <Card
      title="Items"
      extra={
        <Button
          type="primary"
          onClick={() => navigate("/Item/create")}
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
        bordered
        size="small"
        pagination={{
          defaultPageSize: 5,
          showTotal: (total) => `Total ${total} items`,
          showSizeChanger: true,
          pageSizeOptions: ["5", "10", "20"],
          showLessItems: true,
        }}
      />

    </Card>
  );
};

export default ItemList;