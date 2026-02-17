import { Table } from "antd";
import AppLayout from "../layouts/AppLayout";

const columns = [
  { title: "Name", dataIndex: "name" },
  { title: "Email", dataIndex: "email" },
  { title: "Role", dataIndex: "role" },
  { title: "Status", dataIndex: "status" },
];

const data = [
  {
    key: 1,
    name: "John Doe",
    email: "john@doe.com",
    role: "Developer",
    status: "Active",
  },
  {
    key: 2,
    name: "Jane Doe",
    email: "jane@doe.com",
    role: "HR",
    status: "Inactive",
  },
];

export default function Users() {
  return (
    <AppLayout title="Users">
      <div
        style={{
          background: "#fff",
          border: "1px solid #f0f0f0",
          borderRadius: 6,
          padding: 16,
        }}
      >
        <Table
          columns={columns}
          dataSource={data}
          pagination={false}
          size="middle"
        />
      </div>
    </AppLayout>
  );
}
