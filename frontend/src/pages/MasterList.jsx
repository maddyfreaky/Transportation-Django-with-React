 
import React, { useEffect, useState } from "react";
import {
  Tabs,
  List,
  Card,
  Pagination,
  Spin,
  message,
  Checkbox,
  Button,
  Modal,
  Input,
} from "antd";
import api from "../api/axios";
 
const TYPES = [
  { key: "port", label: "Ports" },
  { key: "airport", label: "Airports" },
  { key: "cfs", label: "CFS" },
  { key: "service", label: "Services" },
  { key: "packing", label: "Packing" },
  { key: "container", label: "Containers" },
  { key: "incoterms", label: "Incoterms" },
];
 
const PAGE_SIZE = 20;
const SEARCH_DELAY = 500; // ✅ debounce time (ms)
 
function MasterList() {
  const [activeKey, setActiveKey] = useState("port");
  const [data, setData] = useState({});
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(false);
 
  const [showAll, setShowAll] = useState({});
  const [selected, setSelected] = useState({});
  const [searchText, setSearchText] = useState({});
 
  /* ================= INITIAL LOAD ================= */
  useEffect(() => {
    loadPagedData(activeKey, 1, searchText[activeKey] || "");
  }, [activeKey]);
 
  /* ================= AUTO SEARCH (DEBOUNCE) ================= */
  useEffect(() => {
    const value = searchText[activeKey] || "";
 
    const timer = setTimeout(() => {
      setSelected((p) => ({ ...p, [activeKey]: [] }));
      loadPagedData(activeKey, 1, value);
    }, SEARCH_DELAY);
 
    return () => clearTimeout(timer);
  }, [searchText, activeKey]);
 
  /* ================= LOAD PAGED DATA ================= */
  const loadPagedData = async (type, page, search = "") => {
    setLoading(true);
    try {
      const res = await api.get("api/master-options/list/", {
        params: {
          type,
          page,
          page_size: PAGE_SIZE,
          search,
        },
      });
 
      setData((p) => ({ ...p, [type]: res.data.results }));
      setPagination((p) => ({
        ...p,
        [type]: { total: res.data.total, page },
      }));
      setShowAll((p) => ({ ...p, [type]: false }));
    } catch {
      message.error("Failed to load data ❌");
    } finally {
      setLoading(false);
    }
  };
 
  /* ================= LOAD ALL DATA ================= */
  const loadAllData = async (type) => {
    setLoading(true);
    try {
      const res = await api.get("api/master-options/list/", {
        params: {
          type,
          page: 1,
          page_size: 100000,
          search: searchText[type] || "",
        },
      });
 
      setData((p) => ({ ...p, [type]: res.data.results }));
      setShowAll((p) => ({ ...p, [type]: true }));
    } catch {
      message.error("Failed to load all data ❌");
    } finally {
      setLoading(false);
    }
  };
 
  /* ================= CHECKBOX ================= */
  const handleCheckboxChange = (type, id, checked) => {
    setSelected((p) => {
      const current = p[type] || [];
      return {
        ...p,
        [type]: checked
          ? [...current, id]
          : current.filter((x) => x !== id),
      };
    });
  };
 
  const handleSelectAll = (type, checked) => {
    const ids = (data[type] || []).map((i) => i.id);
    setSelected((p) => ({ ...p, [type]: checked ? ids : [] }));
  };
 
  /* ================= DELETE ================= */
  const handleDelete = (type) => {
    const ids = selected[type] || [];
 
    Modal.confirm({
      title: "Confirm Delete",
      content: `Are you sure you want to delete ${ids.length} record(s)?`,
      okText: "Delete",
      okButtonProps: {
        style: { backgroundColor: "#000", color: "#fff" },
      },
      onOk: async () => {
        try {
          await api.post("api/master-options/bulk-delete/", { ids });
          message.success("Deleted successfully ✅");
          setSelected((p) => ({ ...p, [type]: [] }));
          loadPagedData(type, 1, searchText[type] || "");
        } catch {
          message.error("Delete failed ❌");
        }
      },
    });
  };
 
  const items = data[activeKey] || [];
  const selectedIds = selected[activeKey] || [];
 
  const allChecked =
    items.length > 0 &&
    items.every((i) => selectedIds.includes(i.id));
 
  const indeterminate =
    selectedIds.length > 0 && !allChecked;
 
  const total = pagination[activeKey]?.total || 0;
  const currentPage = pagination[activeKey]?.page || 1;
  const isShowAll = showAll[activeKey];
 
  return (
    <div style={{ padding: "0 24px", marginTop: 24 }}>
      <Card title="Enquiry Master List">
        <Tabs
          activeKey={activeKey}
          onChange={(k) => setActiveKey(k)}
          items={TYPES.map((t) => ({
            key: t.key,
            label: t.label,
            children: (
              <Spin spinning={loading}>
                {/* 🔍 AUTO SEARCH INPUT */}
                <div style={{ padding: "8px 12px" }}>
                  <Input
                    placeholder={`Search ${t.label}`}
                    allowClear
                    value={searchText[t.key] || ""}
                    onChange={(e) =>
                      setSearchText((p) => ({
                        ...p,
                        [t.key]: e.target.value,
                      }))
                    }
                    style={{ maxWidth: 300 }}
                  />
                </div>
 
                {/* HEADER */}
                <div
                  style={{
                    padding: "8px 12px",
                    borderBottom: "1px solid #f0f0f0",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Checkbox
                    indeterminate={indeterminate}
                    checked={allChecked}
                    onChange={(e) =>
                      handleSelectAll(t.key, e.target.checked)
                    }
                  >
                    Select All
                  </Checkbox>
 
                  <div>
                    {selected[t.key]?.length > 0 && (
                      <Button
                        style={{
                          backgroundColor: "#000",
                          color: "#fff",
                          marginRight: 8,
                        }}
                        onClick={() => handleDelete(t.key)}
                      >
                        Delete
                      </Button>
                    )}
 
                    {!isShowAll && total > PAGE_SIZE && (
                      <Button
                        style={{
                          backgroundColor: "#000",
                          color: "#fff",
                        }}
                        onClick={() => loadAllData(t.key)}
                      >
                        Load More
                      </Button>
                    )}
                  </div>
                </div>
 
                <List
                  bordered
                  style={{ padding: 0 }}
                  dataSource={items}
                  renderItem={(item) => (
                    <List.Item style={{ padding: "8px 12px" }}>
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <Checkbox
                          checked={selectedIds.includes(item.id)}
                          onChange={(e) =>
                            handleCheckboxChange(
                              t.key,
                              item.id,
                              e.target.checked
                            )
                          }
                        />
                        <span style={{ marginLeft: 8 }}>
                          {item.value}
                        </span>
                      </div>
                    </List.Item>
                  )}
                />
 
                {!isShowAll && total > PAGE_SIZE && (
                  <Pagination
                    style={{ marginTop: 16, textAlign: "right" }}
                    current={currentPage}
                    total={total}
                    pageSize={PAGE_SIZE}
                    onChange={(p) =>
                      loadPagedData(
                        t.key,
                        p,
                        searchText[t.key] || ""
                      )
                    }
                    showSizeChanger={false}
                  />
                )}
              </Spin>
            ),
          }))}
        />
      </Card>
    </div>
  );
}
 
export default MasterList;
 
 