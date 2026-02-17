 
import React, { useState } from "react";
import {
  Form,
  Input,
  Button,
  Row,
  Col,
  Card,
  message,
  Modal,
  Upload,
  Space,
} from "antd";
import { UploadOutlined, DownloadOutlined } from "@ant-design/icons";
import * as XLSX from "xlsx";
 
import api from "../api/axios";
 
export default function EnquiryMaster() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [bulkModalOpen, setBulkModalOpen] = useState(false);
  const [fileList, setFileList] = useState([]);
 
  /* ================= FORM SUBMIT ================= */
  const onFinish = async (values) => {
    const hasAtLeastOne = Object.values(values).some(
      (v) => v && v.trim() !== ""
    );
 
    if (!hasAtLeastOne) {
      message.warning("Please fill at least one field ⚠️");
      return;
    }
 
    setLoading(true);
 
    try {
      for (const [key, value] of Object.entries(values)) {
        if (value) {
          await api.post("api/master-options/", {
            type: key === "serviceReq" ? "service" : key.replace("Type", ""),
            value,
          });
        }
      }
 
      message.success("Saved successfully ✅");
      form.resetFields();
    } catch (err) {
      message.error("Error saving data ❌");
    } finally {
      setLoading(false);
    }
  };
 
  /* ================= BULK UPLOAD ================= */
  const handleBulkSubmit = async () => {
    if (!fileList.length) {
      message.error("Please select a file ❌");
      return;
    }
 
    try {
      const formData = new FormData();
      formData.append("file", fileList[0]);
 
      const res = await api.post(
        "api/master-options/bulk-upload/",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
 
      const {
        total_created,
        duplicate_count,
        duplicates,
        duplicate_reason,
      } = res.data;
 
      const msgKey = "bulk-upload-msg";
 
      if (duplicate_count > 0) {
        message.open({
          key: msgKey,
          type: "warning",
          duration: 0, // ❗ manual close
          content: (
            <div>
              <div>
                <b>{total_created}</b> records saved successfully.
              </div>
              <div style={{ marginTop: 6 }}>
                <b>{duplicate_count}</b> records skipped.
              </div>
              <div style={{ marginTop: 6 }}>
                {duplicate_reason}
              </div>
              <ul style={{ marginTop: 6 }}>
                {duplicates.map((d, i) => (
                  <li key={i}>
                    <b>{d.field}</b> : {d.value} (row {d.row})
                  </li>
                ))}
              </ul>
            </div>
          ),
        });
 
        // ✅ FORCE AUTO CLOSE AFTER 10 SECONDS
        setTimeout(() => {
          message.destroy(msgKey);
        }, 10000);
      } else {
        message.success({
          content: `${total_created} records saved successfully ✅`,
          duration: 5,
        });
      }
 
      setBulkModalOpen(false);
      setFileList([]);
    } catch (err) {
      message.error("Bulk upload failed ❌");
    }
  };
 
  /* ================= SAMPLE EXCEL ================= */
  const downloadSampleExcel = () => {
    const sampleData = [
      {
        port: "Chennai",
        airport: "Chennai International",
        cfs: "ABC CFS",
        service: "Export",
        packing: "Pallet",
        container: "20FT",
        incoterms: "FOB",
      },
    ];
 
    const worksheet = XLSX.utils.json_to_sheet(sampleData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sample");
    XLSX.writeFile(workbook, "Enquiry_Master_Sample.xlsx");
  };
 
  return (
    <div style={{ padding: 24 }}>
      <Card
        title="Enquiry Master"
        extra={<Button onClick={() => setBulkModalOpen(true)}>Bulk Upload</Button>}
        style={{ maxWidth: 1000, margin: "0 auto" }}
      >
        <Form layout="vertical" form={form} onFinish={onFinish}>
          <Row gutter={16}>
            {[
              "port",
              "airport",
              "cfs",
              "serviceReq",
              "packingType",
              "containerType",
              "incoterms",
            ].map((f) => (
              <Col span={12} key={f}>
                <Form.Item name={f} label={f.replace(/Type|Req/, "")}>
                  <Input />
                </Form.Item>
              </Col>
            ))}
          </Row>
 
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            block
            style={{ backgroundColor: "#000" }}
          >
            Save Master Data
          </Button>
        </Form>
      </Card>
 
      <Modal
        title="Bulk Upload Enquiry Master"
        open={bulkModalOpen}
        onCancel={() => setBulkModalOpen(false)}
        footer={[
          <Button key="cancel" onClick={() => setBulkModalOpen(false)}>
            Cancel
          </Button>,
          <Button key="submit" type="primary" onClick={handleBulkSubmit}>
            Submit
          </Button>,
        ]}
      >
        <Space direction="vertical" style={{ width: "100%" }}>
          <Button
            icon={<DownloadOutlined />}
            type="dashed"
            block
            onClick={downloadSampleExcel}
          >
            Download Sample Excel
          </Button>
 
          <Upload
            beforeUpload={(file) => {
              if (file.size / 1024 / 1024 > 10) {
                message.error("File must be ≤ 10 MB ❌");
                return Upload.LIST_IGNORE;
              }
              setFileList([file]);
              return false;
            }}
            fileList={fileList}
            maxCount={1}
            accept=".xlsx,.xls,.csv"
          >
            <Button icon={<UploadOutlined />}>Select File</Button>
          </Upload>
        </Space>
      </Modal>
    </div>
  );
}