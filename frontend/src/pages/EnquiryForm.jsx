import React, { useState, useEffect } from "react";
 
 
import {
  Form,
  Input,
  Row,
  Col,
  Card,
  Button,
  InputNumber,
  Select,
  message,
} from "antd";
import api from "../api/axios";   // adjust path
 
const { Option } = Select;
 
/* ================= Search Select ================= */
const SearchSelect = (props) => (
  <Select
    showSearch
    allowClear
    optionFilterProp="children"
    filterOption={(input, option) =>
      option?.children?.toLowerCase().includes(input.toLowerCase())
    }
    {...props}
  />
);
 
/* ================= SHIPPING CONFIG ================= */
 
const SHIPPING_CONFIG = {
  transportation: {
    air: {
      import: [
        { name: "pickupAirport", label: "Pickup Airport", type: "select" },
        { name: "consigneeCategory", label: "Consignee Category", type: "select" },
        { name: "clearanceType", label: "Type of Clearance", type: "select" },
        { name: "airlineName", label: "Airlines Name", type: "input" },
      ],
      export: [
        { name: "deliveryAirport", label: "Delivery Airport", type: "select" },
        { name: "shipperCategory", label: "Shipper Category", type: "select" },
        { name: "adCode", label: "AD Code", type: "input" },
      ],
    },
    seaFCL: {
      import: [
        { name: "pickupCFS", label: "Pickup CFS", type: "select" },
        { name: "consigneeCategory", label: "Consignee Category", type: "select" },
        { name: "clearanceType", label: "Type of Clearance", type: "select" },
        { name: "linerName", label: "Liner Name", type: "input" },
      ],
      export: [
        { name: "deliveryCFS", label: "Delivery CFS", type: "select" },
        { name: "shipperCategory", label: "Shipper Category", type: "select" },
        { name: "adCode", label: "AD Code", type: "input" },
      ],
    },
    seaLCL: "sameAsSeaFCL",
  },
 
  freight: {
    air: {
      import: [
        { name: "placeOfReceipt", label: "Place of Receipt", type: "input" },
        { name: "incoterms", label: "Incoterms", type: "select" },
        { name: "airportRepeater", type: "airportRepeater" },
        { name: "consigneeCategory", label: "Consignee Category", type: "select" },
        { name: "clearanceType", label: "Type of Clearance", type: "select" },
        { name: "airlineName", label: "Airlines Name", type: "input" },
      ],
      export: [
        { name: "placeOfReceipt", label: "Place of Receipt", type: "input" },
        { name: "incoterms", label: "Incoterms", type: "select" },
        { name: "airportRepeater", type: "airportRepeater" },
        { name: "shipperCategory", label: "Shipper Category", type: "select" },
        { name: "adCode", label: "AD Code", type: "input" },
      ],
    },
    seaFCL: {
      import: [
        { name: "placeOfReceipt", label: "Place of Receipt", type: "input" },
        { name: "incoterms", label: "Incoterms", type: "select" },
        { name: "airportRepeater", type: "portRepeater" },
        { name: "pickupCFS", label: "Pickup CFS", type: "select" },
        { name: "consigneeCategory", label: "Consignee Category", type: "select" },
        { name: "clearanceType", label: "Type of Clearance", type: "select" },
        { name: "linerName", label: "Liner Name", type: "input" },
      ],
      export: [
        { name: "placeOfReceipt", label: "Place of Receipt", type: "input" },
        { name: "incoterms", label: "Incoterms", type: "select" },
        { name: "airportRepeater", type: "portRepeater" },
        { name: "shipperCategory", label: "Shipper Category", type: "select" },
        { name: "adCode", label: "AD Code", type: "input" },
      ],
    },
    seaLCL: "sameAsSeaFCL",
  },
 
  custom: "sameAsFreight",
};

const CONSIGNEE_OPTIONS = [
  "Manufacturer",
  "Trader",
  "Merchandiser",
];

const CLEARANCE_OPTIONS = [
  "FTWZ (Free Trade Warehousing Zone)",
  "License",
  "Scheme",
  "Duty",
  "Non Duty",
  "CFS Clearance",
  "Factory Clearance",
  "OnWheel Clearance",
];

const DELIVERY_TYPE_OPTIONS = [
  "Cargo Delivery",
  "Container Delivery",
];

const CARGO_TYPE_OPTIONS = [
  "General",
  "DG",
  "Reefer",
];

const PACKING_TYPE_OPTIONS = [
  "PKGS",
  "Drums",
  "Jumbo bags",
  "Pallets",
  "Carton",
  "Full pack",
];
 
const EnquiryForm = ({ hideSubmit = false, form: externalForm }) => {

  const [internalForm] = Form.useForm();
  const form = externalForm || internalForm;

  const [incotermsOptions, setIncotermsOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [portOptions, setPortOptions] = useState([]);
const [airportOptions, setAirportOptions] = useState([]);
const [cfsOptions, setCfsOptions] = useState([]);
const [containerOptions, setContainerOptions] = useState([]);
 
  const service = Form.useWatch("service", form);
  const nature = Form.useWatch("nature", form);
  const transport = Form.useWatch("transport", form);
  const incoterms = Form.useWatch("incoterms", form);
 
/* Incoterm groups */
const PICKUP_ONLY = ["EXW-EX Works", "CIF-Cost, Insurance and Freight"];
const PICKUP_AND_DELIVERY = ["DDP-Delivered Duty Paid", "DDU-Delivered Duty Unpaid", "DPU-Delivered At Place Unloaded", "DAP-Delivered at Place"];
 
  useEffect(() => {
  form.setFieldValue("airports", [{}]);
  form.setFieldValue("ports", [{}]);
 
  /* Reset cargo dimension when switching transport */
  const cargo = form.getFieldValue("cargo") || [];
 
  const updatedCargo = cargo.map((item) => {
    if (transport === "air" && item?.dimensionUnit === "mm") {
      return {
        ...item,
        dimensionUnit: undefined,
        volume: undefined,
      };
    }
    return item;
  });
 
  form.setFieldValue("cargo", updatedCargo);
}, [transport]);
 
 
  // Fetch incoterms options when component mounts
 useEffect(() => {
  const fetchIncoterms = async () => {
    setLoading(true);
    try {
      const res = await api.get("api/master-options/list/?type=incoterms");
      setIncotermsOptions(res.data.results);
     
    } catch (error) {
      console.error(error);
      message.error("Failed to load incoterms");
    } finally {
      setLoading(false);
    }
  };
 
  fetchIncoterms();
}, []);

useEffect(() => {
  const fetchMasters = async () => {
    try {
      const [ports, airports, cfs, containers] = await Promise.all([
        api.get("api/master-options/list/?type=port"),
        api.get("api/master-options/list/?type=airport"),
        api.get("api/master-options/list/?type=cfs"),
        api.get("api/master-options/list/?type=container"),
      ]);

      setPortOptions(ports.data.results);
      setAirportOptions(airports.data.results);
      setCfsOptions(cfs.data.results);
      setContainerOptions(containers.data.results);
      

    } catch (err) {
      message.error("Failed to load master data");
    }
  };

  fetchMasters();
  
}, []);
 
console.log(containerOptions)
  useEffect(() => {
  const cargo = form.getFieldValue("cargo") || [];

  const updatedCargo = cargo.map((item) => {
  if (transport === "air") {
    return {
      ...item,
      noOfContainer: undefined,
      containerType: undefined,
    };
  }
  return item;
});

form.setFieldValue("cargo", updatedCargo);
 
  cargo.forEach((item, index) => {
    if (!item) return;
 
    /* ❌ Remove invalid MM when switching to AIR */
    if (transport === "air" && item.dimensionUnit === "mm") {
      form.setFieldValue(["cargo", index, "dimensionUnit"], undefined);
      form.setFieldValue(["cargo", index, "volume"], undefined);
      return;
    }
 
    /* ✅ Recalculate automatically */
    if (
      item.length &&
      item.breadth &&
      item.height &&
      item.packages &&
      item.dimensionUnit
    ) {
      let volume = 0;
 
      /* ✈️ AIR */
      if (transport === "air") {
        if (item.dimensionUnit === "cm") {
          volume =
            (item.length * item.breadth * item.height) / 6000 *
            item.packages;
        } else if (item.dimensionUnit === "inch") {
          volume =
            (item.length * item.breadth * item.height) / 366 *
            item.packages;
        }
      }
 
      /* 🚢 SEA */
      else if (transport === "seaFCL" || transport === "seaLCL") {
        if (item.dimensionUnit === "cm") {
          volume =
            (item.length * item.breadth * item.height) / 1000000 *
            item.packages;
        } else if (item.dimensionUnit === "inch") {
          volume =
            (item.length * item.breadth * item.height) / 61024 *
            item.packages;
        } else if (item.dimensionUnit === "mm") {
          volume =
            (item.length * item.breadth * item.height) / 1000000000 *
            item.packages;
        }
      }
 
      form.setFieldValue(
        ["cargo", index, "volume"],
        Number(volume.toFixed(3))
      );
    }
  });
}, [transport]);
 
 
 
  /* ========== FIELD RENDERER ========== */
 
  const renderField = (field) => {
    switch (field.type) {
      case "select":
        if (field.name === "incoterms") {
          return (
            <SearchSelect
              placeholder={`Select ${field.label}`}
              loading={loading}
              notFoundContent={loading ? "Loading..." : "No incoterms found"}
            >
              {incotermsOptions.map((option) => (
                <Option key={option.id} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </SearchSelect>
          );
        }
        if (field.name === "consigneeCategory") {
  return (
    <Select>
      {CONSIGNEE_OPTIONS.map((opt) => (
        <Option key={opt} value={opt}>{opt}</Option>
      ))}
    </Select>
  );
}

if (field.name === "clearanceType") {
  return (
    <Select>
      {CLEARANCE_OPTIONS.map((opt) => (
        <Option key={opt} value={opt}>{opt}</Option>
      ))}
    </Select>
  );
}

if (field.name === "deliveryType") {
  return (
    <Select>
      {DELIVERY_TYPE_OPTIONS.map((opt) => (
        <Option key={opt} value={opt}>{opt}</Option>
      ))}
    </Select>
  );
}

if (
  field.name === "pickupAirport"
) {
  return (
    <SearchSelect>
      {airportOptions.map((opt) => (
        <Option key={opt.id} value={opt.value}>
          {opt.label}
        </Option>
      ))}
    </SearchSelect>
  );
}

if (field.name === "pickupCFS") {
  return (
    <SearchSelect>
      {cfsOptions.map((opt) => (
        <Option key={opt.id} value={opt.value}>
          {opt.label}
        </Option>
      ))}
    </SearchSelect>
  );
}

if (field.name === "containerType") {
  return (
    <SearchSelect>
      {containerOptions.map((opt) => (
        <Option key={opt.id} value={opt.value}>
          {opt.label}
        </Option>
      ))}
    </SearchSelect>
  );
}
        return <SearchSelect placeholder={`Select ${field.label}`} />;
 
      case "input":
        return <Input />;
 
      case "airportRepeater":
        return (
          <Form.List name="airports">
            {(fields, { add, remove }) => {
              const fieldList = fields.length ? fields : [{ name: 0, key: 0 }];
 
              return (
                <>
                  {fieldList.map((field, index) => (
                    <Row key={field.key || index} gutter={16} align="middle">
                     
                      <Col span={9}>
                        <Form.Item
                          name={[field.name, "loading"]}
                          label="Airport of Loading"
                        >
                          <SearchSelect>
                            {airportOptions.map((opt) => (
                              <Option key={opt.id} value={opt.value}>
                                {opt.label}
                              </Option>
                            ))}
                          </SearchSelect>
                        </Form.Item>
                      </Col>
 
                      <Col span={9}>
                        <Form.Item
                          name={[field.name, "discharge"]}
                          label="Airport of Discharge"
                        >
                          <SearchSelect>
  {airportOptions.map((opt) => (
    <Option key={opt.id} value={opt.value}>
      {opt.label}
    </Option>
  ))}
</SearchSelect>
                        </Form.Item>
                      </Col>
 
                      <Col span={6} style={{ display: "flex", gap: 8 }}>
                       
                        <Button
                          type="dashed"
                          onClick={() => add()}
                        >
                          + Add
                        </Button>
 
                        {index > 0 && (
                          <Button danger onClick={() => remove(field.name)}>
                            Remove
                          </Button>
                        )}
 
                      </Col>
 
                    </Row>
                  ))}
                </>
              );
            }}
          </Form.List>
        );
 
      case "portRepeater":
        return (
          <Form.List name="ports">
            {(fields, { add, remove }) => {
              const fieldList = fields.length ? fields : [{ name: 0, key: 0 }];
 
              return (
                <>
                  {fieldList.map((field, index) => (
                    <Row key={field.key || index} gutter={16} align="middle">
                     
                      <Col span={9}>
                        <Form.Item
                          name={[field.name, "loading"]}
                          label="Port of Loading"
                        >
                          <SearchSelect>
  {portOptions.map((opt) => (
    <Option key={opt.id} value={opt.value}>
      {opt.label}
    </Option>
  ))}
</SearchSelect>
                        </Form.Item>
                      </Col>
 
                      <Col span={9}>
                        <Form.Item
                          name={[field.name, "discharge"]}
                          label="Port of Discharge"
                        >
                          <SearchSelect>
  {portOptions.map((opt) => (
    <Option key={opt.id} value={opt.value}>
      {opt.label}
    </Option>
  ))}
</SearchSelect>
                        </Form.Item>
                      </Col>
 
                      <Col span={6} style={{ display: "flex", gap: 8 }}>
                       
                        <Button
                          type="dashed"
                          onClick={() => add()}
                        >
                          + Add
                        </Button>
 
                        {index > 0 && (
                          <Button danger onClick={() => remove(field.name)}>
                            Remove
                          </Button>
                        )}
 
                      </Col>
 
                    </Row>
                  ))}
                </>
              );
            }}
          </Form.List>
        );
 
      default:
        return <Input />;
    }
  };
 
  const getShippingFields = () => {
  if (!service || !nature || !transport) return [];
 
  let config = SHIPPING_CONFIG[service];
 
  if (config === "sameAsFreight") {
    config = SHIPPING_CONFIG["freight"];
  }
 
  let transportConfig = config?.[transport];
 
  if (transportConfig === "sameAsSeaFCL") {
    transportConfig = config["seaFCL"];
  }
 
  let fields = [...(transportConfig?.[nature] || [])];
 
  /* ✅ Add Pickup Airport for Air Import (Freight / Custom) */
if (
  (service === "freight" || service === "custom") &&
  nature === "import" &&
  transport === "air"
) {
  const insertIndex = fields.findIndex(
    (f) => f.name === "incoterms"
  );
 
  if (insertIndex !== -1) {
    fields.splice(insertIndex + 1, 0, {
      name: "pickupAirport",
      label: "Pickup Airport",
      type: "select",
    });
  }
}
 
 
  /* ✅ Replace Liner Name → Coloader Name */
  if (
    (service === "freight" || service === "custom") &&
    nature === "import" &&
    transport === "seaFCL"
  ) {
    fields = fields.map((field) =>
      field.name === "linerName"
        ? {
            ...field,
            name: "coloaderName",
            label: "Coloader Name",
          }
        : field
    );
  }
 
  /* ✅ Add Pickup fields */
  if (incoterms && PICKUP_ONLY.includes(incoterms)) {
    fields.push(
      { name: "pickupLocation", label: "Pickup Location", type: "input" },
      { name: "pickupZip", label: "Pickup Zip Code", type: "input" },
      { name: "pickupAddress", label: "Pickup Address", type: "input" },
      { name: "pickupContact", label: "Pickup Contact", type: "input" }
    );
  }
 
  /* ✅ Add Pickup + Delivery fields */
  if (incoterms && PICKUP_AND_DELIVERY.includes(incoterms)) {
    fields.push(
      { name: "pickupLocation", label: "Pickup Location", type: "input" },
      { name: "pickupZip", label: "Pickup Zip Code", type: "input" },
      { name: "pickupAddress", label: "Pickup Address", type: "input" },
      { name: "pickupContact", label: "Pickup Contact", type: "input" },
 
      { name: "deliveryLocation", label: "Delivery Location", type: "input" },
      { name: "deliveryZip", label: "Delivery Zip Code", type: "input" },
      { name: "deliveryAddress", label: "Delivery Address", type: "input" },
      { name: "deliveryContact", label: "Delivery Contact", type: "input" }
    );
  }
 
  /* ✅ KEEP YOUR EXISTING LOGIC */
  if (service === "custom" && nature === "import") {
    fields = [
      ...fields,
      { name: "deliveryType", label: "Delivery Type", type: "select" },
    ];
  }
 
  return fields;
};
 
 
  const handleValuesChange = (_, allValues) => {
  const cargo = allValues.cargo || [];
 
  cargo.forEach((item, index) => {
    if (
      item?.length &&
      item?.breadth &&
      item?.height &&
      item?.packages &&
      item?.dimensionUnit
    ) {
      let volume = 0;
 
      /* ✈️ AIR (Volumetric Weight) */
      if (transport === "air") {
        if (item.dimensionUnit === "cm") {
          volume =
            (item.length * item.breadth * item.height) / 6000 *
            item.packages;
        } else if (item.dimensionUnit === "inch") {
          volume =
            (item.length * item.breadth * item.height) / 366 *
            item.packages;
        }
      }
 
      /* 🚢 SEA (CBM) */
      else if (transport === "seaFCL" || transport === "seaLCL") {
        if (item.dimensionUnit === "cm") {
          volume =
            (item.length * item.breadth * item.height) / 1000000 *
            item.packages;
        } else if (item.dimensionUnit === "inch") {
          volume =
            (item.length * item.breadth * item.height) / 61024 *
            item.packages;
        } else if (item.dimensionUnit === "mm") {
          volume =
            (item.length * item.breadth * item.height) / 1000000000 *
            item.packages;
        }
      }
 
      form.setFieldValue(
        ["cargo", index, "volume"],
        Number(volume.toFixed(3))
      );
    }
  });
};
 
 
 const onFinish = async (values) => {
  try {
    const payload = {
  service: values.service,
  nature: values.nature,
  transport: values.transport,

  organization: values.organization,
  contact_name: values.contactName,
  job_title: values.jobTitle,
  mobile: values.mobile,
  email: values.email,
  whatsapp: values.whatsapp,
  city: values.city,

  shipping_info: {
    place_of_receipt: values.placeOfReceipt,
    incoterms: values.incoterms,
    pickup_cfs: values.pickupCFS,
    consignee_category: values.consigneeCategory,
    clearance_type: values.clearanceType,
    airline_name: values.airlineName,
    liner_name: values.linerName,
    pickup_location: values.pickupLocation,
    pickup_zip: values.pickupZip,
    pickup_address: values.pickupAddress,
    pickup_contact: values.pickupContact,
    delivery_location: values.deliveryLocation,
    delivery_zip: values.deliveryZip,
    delivery_address: values.deliveryAddress,
    delivery_contact: values.deliveryContact
  },

  routing: [
    ...(values.airports || []),
    ...(values.ports || [])
  ],

  cargo: (values.cargo || []).map((item) => ({
    commodity: item.commodity,
    cargo_type: item.cargoType,
    packages: item.packages,
    packing_type: item.packingType,
    no_of_container: item.noOfContainer,
    container_type: item.containerType,
    gross: item.gross,
    net: item.net,
    dimension_unit: item.dimensionUnit,
    length: item.length,
    breadth: item.breadth,
    height: item.height,
    volume: item.volume,
    remarks: item.remarks,
  })),
};
    console.log(payload)
    await api.post("api/enquiry/create/", payload);

    message.success("Enquiry saved successfully");
    form.resetFields();

  } catch (error) {
    console.log("ERROR RESPONSE:", error.response?.data);
    message.error("Failed to save enquiry");
  }
};
 
  return (
    <div style={{ padding: 20, background: "#f5f5f5" }}>
      <Form
        layout="vertical"
        form={form}
        onValuesChange={handleValuesChange}
        onFinish={onFinish}
        initialValues={{ cargo: [{}] }}
      >
        {/* SERVICE REQUIREMENTS */}
        <Card title="Service Requirements" style={{ marginBottom: 20 }}>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="service" label="Service Request">
                <SearchSelect>
                  <Option value="transportation">Transportation</Option>
                  <Option value="freight">Freight Forwarding</Option>
                  <Option value="custom">Custom Clearance</Option>
                </SearchSelect>
              </Form.Item>
            </Col>
 
            <Col span={8}>
              <Form.Item name="nature" label="Nature of Shipment">
                <SearchSelect>
                  <Option value="import">Import</Option>
                  <Option value="export">Export</Option>
                </SearchSelect>
              </Form.Item>
            </Col>
 
            <Col span={8}>
              <Form.Item name="transport" label="Mode of Transport">
                <SearchSelect>
                  <Option value="air">Air</Option>
                  <Option value="seaFCL">Sea FCL</Option>
                  <Option value="seaLCL">Sea LCL</Option>
                </SearchSelect>
              </Form.Item>
            </Col>
          </Row>
        </Card>
 
        {/* SHIPPING INFO */}
        <Card title="Shipping Info" style={{ marginBottom: 20 }}>
          <Row gutter={16}>
  {(() => {
    const fields = getShippingFields();
 
    const repeaterIndex = fields.findIndex(
      (f) => f.type === "airportRepeater" || f.type === "portRepeater"
    );
 
    const beforeRepeater =
      repeaterIndex !== -1 ? fields.slice(0, repeaterIndex) : fields;
 
    const repeaterField =
      repeaterIndex !== -1 ? fields[repeaterIndex] : null;
 
    const afterRepeater =
      repeaterIndex !== -1 ? fields.slice(repeaterIndex + 1) : [];
 
    const pickupFields = afterRepeater.filter((f) =>
      f.name?.startsWith("pickup")
    );
 
    const deliveryFields = afterRepeater.filter((f) =>
      f.name?.startsWith("delivery")
    );
 
    const normalFields = afterRepeater.filter(
      (f) =>
        !f.name?.startsWith("pickup") &&
        !f.name?.startsWith("delivery")
    );
 
    return (
      <>
        {/* BEFORE REPEATER */}
        {beforeRepeater.map((field) => (
          <Col span={8} key={field.name}>
            <Form.Item name={field.name} label={field.label}>
              {renderField(field)}
            </Form.Item>
          </Col>
        ))}
 
        {/* REPEATER */}
        {repeaterField && (
          <Col span={24} key={repeaterField.name}>
            {renderField(repeaterField)}
          </Col>
        )}
 
        {/* ✅ PICKUP ROW (Single Row) */}
        {pickupFields.length > 0 && (
          <Col span={24}>
            <Row gutter={16}>
              {pickupFields.map((field) => (
                <Col span={6} key={field.name}>
                  <Form.Item name={field.name} label={field.label}>
                    {renderField(field)}
                  </Form.Item>
                </Col>
              ))}
            </Row>
          </Col>
        )}
 
        {/* ✅ DELIVERY ROW (Single Row) */}
        {deliveryFields.length > 0 && (
          <Col span={24}>
            <Row gutter={16}>
              {deliveryFields.map((field) => (
                <Col span={6} key={field.name}>
                  <Form.Item name={field.name} label={field.label}>
                    {renderField(field)}
                  </Form.Item>
                </Col>
              ))}
            </Row>
          </Col>
        )}
 
        {/* REMAINING FIELDS */}
        {normalFields.map((field) => (
          <Col span={8} key={field.name}>
            <Form.Item name={field.name} label={field.label}>
              {renderField(field)}
            </Form.Item>
          </Col>
        ))}
      </>
    );
  })()}
</Row>
 
        </Card>
 
        <Card title="Cargo Details" style={{ marginBottom: 20 }}>
 
          <Form.List name="cargo">
            {(fields, { add, remove }) => (
              <>
                {fields.map((field, index) => (
                  <Card
                    key={field.key}
                    title={`# ${index + 1}`}
                    style={{ marginBottom: 20, background: "#fafafa" }}
                    extra={
                      fields.length > 1 && (
                        <Button
                          danger
                          size="small"
                          onClick={() => remove(field.name)}
                        >
                          Remove
                        </Button>
                      )
                    }
                  >
                    <Row gutter={16}>
 
                      <Col span={8}>
                        <Form.Item name={[field.name, "commodity"]} label="Commodity">
                          <Input />
                        </Form.Item>
                      </Col>
 
                      <Col span={8}>
                        <Form.Item name={[field.name, "cargoType"]} label="Cargo Type">
                          <Select>
                            <Option value="general">General</Option>
                            <Option value="fragile">Fragile</Option>
                            <Option value="hazardous">Hazardous</Option>
                            <Option value="perishable">Perishable</Option>
                          </Select>
                        </Form.Item>
                      </Col>
 
                      <Col span={8}>
                        <Form.Item name={[field.name, "packages"]} label="No of Packages">
                          <InputNumber style={{ width: "100%" }} />
                        </Form.Item>
                      </Col>
 
                      <Col span={8}>
                        <Form.Item name={[field.name, "packingType"]} label="Packing Type">
                          <Input />
                        </Form.Item>
                      </Col>

                      {/* ✅ SEA ONLY FIELDS */}
{(transport === "seaFCL" || transport === "seaLCL") && (
  <>
    <Col span={8}>
      <Form.Item
        name={[field.name, "noOfContainer"]}
        label="No of Container"
      >
        <InputNumber style={{ width: "100%" }} />
      </Form.Item>
    </Col>

    <Col span={8}>
      <Form.Item
        name={[field.name, "containerType"]}
        label="Container Type"
      >
        <Select placeholder="Select Container Type">
          
        </Select>
      </Form.Item>
    </Col>
  </>
)}
 
                      <Col span={8}>
                        <Form.Item name={[field.name, "gross"]} label="Gross Weight">
                          <InputNumber style={{ width: "100%" }} />
                        </Form.Item>
                      </Col>
 
                      <Col span={8}>
                        <Form.Item name={[field.name, "net"]} label="Net Weight">
                          <InputNumber style={{ width: "100%" }} />
                        </Form.Item>
                      </Col>
 
                      <Col span={4}>
                        <Form.Item name={[field.name, "dimensionUnit"]} label="Dimension In">
  <Select>
    <Option value="cm">CM</Option>
    <Option value="inch">INCH</Option>
 
    {(transport === "seaFCL" || transport === "seaLCL") && (
      <Option value="mm">MM</Option>
    )}
  </Select>
</Form.Item>
 
                      </Col>
 
                      <Col span={5}>
                        <Form.Item name={[field.name, "length"]} label="Length">
                          <InputNumber style={{ width: "100%" }} />
                        </Form.Item>
                      </Col>
 
                      <Col span={5}>
                        <Form.Item name={[field.name, "breadth"]} label="Breadth">
                          <InputNumber style={{ width: "100%" }} />
                        </Form.Item>
                      </Col>
 
                      <Col span={5}>
                        <Form.Item name={[field.name, "height"]} label="Height">
                          <InputNumber style={{ width: "100%" }} />
                        </Form.Item>
                      </Col>
 
                      <Col span={5}>
                        <Form.Item name={[field.name, "volume"]} label={transport === "air" ? "Volumetric Weight" : "Volume (CBM)"}>
                          <InputNumber style={{ width: "100%" }} />
                        </Form.Item>
                      </Col>
 
                      <Col span={24}>
                        <Form.Item name={[field.name, "remarks"]} label="Remarks">
                          <Input.TextArea rows={2} />
                        </Form.Item>
                      </Col>
 
                    </Row>
                  </Card>
                ))}
 
                <Button type="dashed" size="small" onClick={() => add()}>
                  + Add More
                </Button>
              </>
            )}
          </Form.List>
 
        </Card>
 
 
        <Card title="Contact Details" style={{ marginBottom: 20 }}>
          <Row gutter={16}>
 
            <Col span={8}>
              <Form.Item name="organization" label="Organization Name">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="contactName" label="Contact Name">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="jobTitle" label="Job Title">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="mobile" label="Mobile No">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="email" label="Email Id">
                <Input type="email" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="whatsapp" label="Whatsapp No">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="city" label="City Name">
                <Input />
              </Form.Item>
            </Col>
 
          </Row>
        </Card>
 
       {!hideSubmit && (
  <Button type="primary" htmlType="submit">
    SUBMIT
  </Button>
)}
      </Form>
    </div>
  );
};
 
export default EnquiryForm;
 