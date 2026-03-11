import React, { useEffect, useState } from "react";
import { Button, Card, Table, Input, Popconfirm, message } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const ItemGroupList = () => {

  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [searchText, setSearchText] = useState("");

  const fetchGroups = async () => {
    try {
      const res = await api.get("api/item-groups/");
      setData(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`api/item-groups/${id}/`);
      message.success("Item group deleted");
      fetchGroups();
    } catch {
      message.error("Delete failed");
    }
  };

  useEffect(() => {
    fetchGroups();
  }, []);

  const filteredData = data.filter((item) =>
    item.group_name?.toLowerCase().includes(searchText.toLowerCase())
  );

  const columns = [
    {
      title: "Group Name",
      dataIndex: "group_name",
      key: "group_name",
    },
    {
      title: "HSN/SAC",
      dataIndex: "hsn_sac",
      key: "hsn_sac",
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <div style={{ display: "flex", gap: 16 }}>
          <EditOutlined
            style={{ color: "#1890ff", fontSize: 18 }}
          />

          <Popconfirm
            title="Delete this group?"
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
      title="Item Group"
      extra={
        <Button
          type="primary"
          onClick={() => navigate("/ItemGroup/create")}
        >
          Create
        </Button>
      }
    >

      <Input
        placeholder="Search"
        style={{ marginBottom: 16, width: 300 }}
        allowClear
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

export default ItemGroupList;