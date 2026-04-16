import React, { useMemo, useState } from "react";
import {
  LayoutDashboard,
  Package,
  FileText,
  FlaskConical,
  Factory,
  ShieldCheck,
  TriangleAlert,
  CircleCheckBig,
  SearchCheck,
  Files,
  Building2,
  ClipboardList,
  FileBadge,
  FileSearch,
  Download,
  ExternalLink,
  Menu,
  X,
  ChevronRight
} from "lucide-react";

const iconForMenu = (item) => {
  if (item === "Dashboard") return <LayoutDashboard size={16} />;
  if (item === "Products") return <Package size={16} />;
  if (item === "Documents") return <FileText size={16} />;
  if (item === "Testing") return <FlaskConical size={16} />;
  if (item === "Suppliers") return <Factory size={16} />;
  return <ChevronRight size={16} />;
};

const confidenceColor = (label) => {
  if (label === "Official database") {
    return { bg: "#ecfdf3", color: "#027a48", border: "#abefc6" };
  }
  if (label === "Manual pre-check") {
    return { bg: "#eef2ff", color: "#3538cd", border: "#c7d7fe" };
  }
  if (label === "Supplier provided only") {
    return { bg: "#fff4e5", color: "#b54708", border: "#fed7aa" };
  }
  return { bg: "#fef3f2", color: "#b42318", border: "#fecdca" };
};

const confidenceForDoc = (verifiedAt, verifiedVia) => {
  const text = `${verifiedAt ?? ""} ${verifiedVia ?? ""}`.toLowerCase();
  if (
    text.includes("tüv") ||
    text.includes("intertek") ||
    text.includes("ul") ||
    text.includes("database") ||
    text.includes("public certificate")
  ) {
    return "Official database";
  }
  if (
    text.includes("manual") ||
    text.includes("internal pre-check") ||
    text.includes("reviewed against")
  ) {
    return "Manual pre-check";
  }
  if (text.includes("supplier")) {
    return "Supplier provided only";
  }
  return "Not confirmed";
};

const productsData = [
  {
    id: 1,
    name: "USB Wall Charger 20W",
    supplier: "Shenzhen PowerTech",
    status: "Missing Tests",
    country: "China",
    sku: "CHG-20W-001",
    docs: {
      doc: true,
      testReport: false,
      labeling: false,
      userManual: true
    },
    standards: ["EN 62368-1", "EN 55032", "EN 55035"],
    mandatoryTests: [
      "Electrical safety review",
      "Overheating / temperature rise check",
      "EMC check",
      "Labeling verification"
    ],
    risks: ["Overheating test missing", "Label artwork not verified"],
    notes:
      "Supplier provided partial file only. Independent testing may be required.",
    documentFiles: [
      {
        name: "Declaration of Conformity",
        type: "Certificate",
        status: "Verified",
        verifiedAt: "TÜV Rheinland Certipedia",
        verifiedVia: "Online report number cross-check"
      },
      {
        name: "LVD Test Report",
        type: "Test Report",
        status: "Requested"
      },
      {
        name: "EMC Test Report",
        type: "Test Report",
        status: "Pending",
        verifiedAt: "Supplier submission",
        verifiedVia: "Awaiting manual review with lab team"
      },
      {
        name: "Label Artwork File",
        type: "Labeling",
        status: "Missing"
      }
    ]
  },
  {
    id: 2,
    name: "LED Desk Lamp",
    supplier: "Ningbo Light Co.",
    status: "Complete",
    country: "China",
    sku: "LMP-LED-204",
    docs: {
      doc: true,
      testReport: true,
      labeling: true,
      userManual: true
    },
    standards: ["EN 60598-1", "EN 62493"],
    mandatoryTests: [
      "Electrical safety review",
      "Photobiological / applicable lamp checks",
      "Labeling verification"
    ],
    risks: [],
    notes: "Technical file appears complete for current review scope.",
    documentFiles: [
      {
        name: "Declaration of Conformity",
        type: "Certificate",
        status: "Verified",
        verifiedAt: "Intertek directory",
        verifiedVia: "Document reference match"
      },
      {
        name: "Lamp Safety Report",
        type: "Test Report",
        status: "Verified",
        verifiedAt: "Supplier technical file",
        verifiedVia: "Reviewed against provided standard list"
      },
      {
        name: "Label Artwork File",
        type: "Labeling",
        status: "Verified",
        verifiedAt: "Internal pre-check",
        verifiedVia: "Manual document check"
      }
    ]
  },
  {
    id: 3,
    name: "Power Bank 10000mAh",
    supplier: "Guangzhou Energy Ltd.",
    status: "Under Review",
    country: "China",
    sku: "PB-10K-332",
    docs: {
      doc: true,
      testReport: true,
      labeling: false,
      userManual: false
    },
    standards: ["EN IEC 62368-1", "UN38.3", "EMC review pending"],
    mandatoryTests: [
      "Battery transport documentation review",
      "Electrical safety review",
      "EMC check",
      "Labeling verification"
    ],
    risks: ["Battery transport documentation to confirm"],
    notes: "Documents received, but final file review is still ongoing.",
    documentFiles: [
      {
        name: "Declaration of Conformity",
        type: "Certificate",
        status: "Pending",
        verifiedAt: "Supplier submission",
        verifiedVia: "Pending external reference check"
      },
      {
        name: "UN38.3 Summary",
        type: "Transport",
        status: "Verified",
        verifiedAt: "Supplier file archive",
        verifiedVia: "Manual pre-check"
      },
      {
        name: "User Manual",
        type: "Manual",
        status: "Requested"
      },
      {
        name: "Label Artwork File",
        type: "Labeling",
        status: "Missing"
      }
    ]
  }
];

const suppliersData = [
  {
    name: "Shenzhen PowerTech",
    products: ["USB Wall Charger 20W"],
    documents: [
      {
        name: "Declaration of Conformity",
        status: "Verified",
        verifiedAt: "TÜV Rheinland Certipedia",
        verifiedVia: "Online report number cross-check"
      },
      { name: "LVD Test Report", status: "Requested" },
      {
        name: "EMC Test Report",
        status: "Pending",
        verifiedAt: "Supplier submission",
        verifiedVia: "Awaiting manual review with lab team"
      },
      { name: "Label Artwork File", status: "Missing" }
    ]
  },
  {
    name: "Ningbo Light Co.",
    products: ["LED Desk Lamp"],
    documents: [
      {
        name: "Declaration of Conformity",
        status: "Verified",
        verifiedAt: "Intertek directory",
        verifiedVia: "Document reference match"
      },
      {
        name: "Lamp Safety Report",
        status: "Verified",
        verifiedAt: "Supplier technical file",
        verifiedVia: "Reviewed against provided standard list"
      },
      {
        name: "Label Artwork File",
        status: "Verified",
        verifiedAt: "Internal pre-check",
        verifiedVia: "Manual document check"
      }
    ]
  },
  {
    name: "Guangzhou Energy Ltd.",
    products: ["Power Bank 10000mAh"],
    documents: [
      {
        name: "Declaration of Conformity",
        status: "Pending",
        verifiedAt: "Supplier submission",
        verifiedVia: "Pending external reference check"
      },
      {
        name: "UN38.3 Summary",
        status: "Verified",
        verifiedAt: "Supplier file archive",
        verifiedVia: "Manual pre-check"
      },
      { name: "User Manual", status: "Requested" },
      { name: "Label Artwork File", status: "Missing" }
    ]
  }
];

const labTestsData = [
  {
    id: 1,
    productId: 1,
    productName: "USB Wall Charger 20W",
    supplier: "Shenzhen PowerTech",
    testName: "LVD Safety Test",
    reason: "Supplier file missing independent LVD test report",
    lab: "V-Trust Lab",
    requestedOn: "2026-04-10",
    status: "In Progress"
  },
  {
    id: 2,
    productId: 1,
    productName: "USB Wall Charger 20W",
    supplier: "Shenzhen PowerTech",
    testName: "Overheating / Temperature Rise Test",
    reason: "Additional verification requested for charger safety",
    lab: "V-Trust Lab",
    requestedOn: "2026-04-12",
    status: "Requested"
  },
  {
    id: 3,
    productId: 3,
    productName: "Power Bank 10000mAh",
    supplier: "Guangzhou Energy Ltd.",
    testName: "Battery Performance Verification",
    reason: "Client requested independent battery safety review",
    lab: "V-Trust Lab",
    requestedOn: "2026-04-08",
    status: "Complete",
    reportName: "VTL-BAT-2026-0418.pdf",
    reportNote: "Final lab report uploaded and ready for client review"
  }
];

const statusColor = (status) => {
  if (status === "Complete") return "#1f9d55";
  if (status === "Missing Tests") return "#c97a10";
  return "#3559e0";
};

const statusBg = (status) => {
  if (status === "Complete") return "#e9f8ee";
  if (status === "Missing Tests") return "#fff4e5";
  return "#eef2ff";
};

const fileStatusColor = (status) => {
  if (status === "Verified") {
    return { bg: "#ecfdf3", color: "#027a48", border: "#abefc6" };
  }
  if (status === "Pending") {
    return { bg: "#eef2ff", color: "#3538cd", border: "#c7d7fe" };
  }
  if (status === "Requested") {
    return { bg: "#fff4e5", color: "#b54708", border: "#fed7aa" };
  }
  return { bg: "#fef3f2", color: "#b42318", border: "#fecdca" };
};

const labStatusColor = (status) => {
  if (status === "Complete") {
    return { bg: "#ecfdf3", color: "#027a48", border: "#abefc6" };
  }
  if (status === "In Progress") {
    return { bg: "#eef2ff", color: "#3538cd", border: "#c7d7fe" };
  }
  return { bg: "#fff4e5", color: "#b54708", border: "#fed7aa" };
};

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f8fafc",
    fontFamily:
      "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    color: "#101828"
  },
  mobileTopBar: {
    display: "none",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px 16px",
    background: "#111827",
    color: "#ffffff",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
    position: "sticky",
    top: 0,
    zIndex: 30
  },
  card: {
    background: "#ffffff",
    borderRadius: "18px",
    padding: "22px",
    boxShadow: "0 1px 2px rgba(16,24,40,0.04), 0 12px 32px rgba(16,24,40,0.06)",
    border: "1px solid #eaecf0"
  },
  pageTitle: {
    margin: "6px 0 0 0",
    fontSize: "30px",
    lineHeight: 1.1,
    letterSpacing: "-0.03em",
    fontWeight: 700,
    color: "#101828"
  },
  button: {
    background: "#ffffff",
    border: "1px solid #d0d5dd",
    borderRadius: "10px",
    padding: "9px 13px",
    cursor: "pointer",
    fontWeight: 600,
    whiteSpace: "nowrap",
    color: "#344054",
    fontSize: "14px",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px"
  },
  primaryButton: {
    background: "#0f172a",
    color: "#ffffff",
    border: "1px solid #0f172a",
    borderRadius: "10px",
    padding: "10px 15px",
    cursor: "pointer",
    fontWeight: 600,
    whiteSpace: "nowrap",
    fontSize: "14px",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px"
  },
  secondaryButton: {
    background: "#ffffff",
    color: "#344054",
    border: "1px solid #d0d5dd",
    borderRadius: "10px",
    padding: "10px 15px",
    cursor: "pointer",
    fontWeight: 600,
    whiteSpace: "nowrap",
    fontSize: "14px",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px"
  },
  chipNeutral: {
    background: "#f8fafc",
    color: "#475467",
    border: "1px solid #eaecf0",
    borderRadius: "999px",
    padding: "8px 12px",
    fontSize: "13px",
    fontWeight: 600,
    display: "inline-flex",
    alignItems: "center",
    gap: "6px"
  },
  tableWrap: {
    overflowX: "auto",
    WebkitOverflowScrolling: "touch"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "14px",
    minWidth: "760px"
  },
  compactStatus: (status) => ({
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    padding: "6px 10px",
    borderRadius: "999px",
    background: statusBg(status),
    color: statusColor(status),
    fontWeight: 600,
    fontSize: "13px",
    textAlign: "center",
    whiteSpace: "nowrap"
  })
};

function App() {
  const [selectedId, setSelectedId] = useState(1);
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const selectedProduct = useMemo(
    () => productsData.find((p) => p.id === selectedId) ?? productsData[0],
    [selectedId]
  );

  const productsInReview = productsData.length;
  const missingDocs = productsData.filter(
    (p) =>
      !p.docs.doc ||
      !p.docs.testReport ||
      !p.docs.labeling ||
      !p.docs.userManual
  ).length;
  const completed = productsData.filter((p) => p.status === "Complete").length;

  const StatCard = ({ label, value, icon }) => (
    <div style={styles.card} className="stat-card">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          color: "#667085",
          fontSize: 14
        }}
      >
        {icon}
        <span>{label}</span>
      </div>
      <h2
        style={{
          margin: "12px 0 0 0",
          fontSize: 34,
          fontWeight: 700,
          color: "#101828"
        }}
      >
        {value}
      </h2>
    </div>
  );

  const DocRow = ({ label, ok }) => (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "12px 0",
        borderBottom: "1px solid #eaecf0",
        gap: "12px"
      }}
    >
      <span style={{ color: "#344054", lineHeight: 1.4 }}>{label}</span>
      <span
        style={{
          fontWeight: 700,
          color: ok ? "#1f9d55" : "#c97a10",
          whiteSpace: "nowrap"
        }}
      >
        {ok ? "Received" : "Missing"}
      </span>
    </div>
  );

  const FileChip = ({ status }) => {
    const style = fileStatusColor(status);
    const icon =
      status === "Verified" ? (
        <CircleCheckBig size={14} />
      ) : status === "Pending" ? (
        <SearchCheck size={14} />
      ) : status === "Requested" ? (
        <Files size={14} />
      ) : (
        <TriangleAlert size={14} />
      );

    return (
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          padding: "7px 11px",
          borderRadius: "999px",
          background: style.bg,
          color: style.color,
          border: `1px solid ${style.border}`,
          fontWeight: 700,
          fontSize: "12px"
        }}
      >
        {icon}
        {status}
      </span>
    );
  };

  const ConfidenceChip = ({ label }) => {
    const style = confidenceColor(label);
    const icon =
      label === "Official database" ? (
        <ShieldCheck size={14} />
      ) : label === "Manual pre-check" ? (
        <SearchCheck size={14} />
      ) : label === "Supplier provided only" ? (
        <Building2 size={14} />
      ) : (
        <TriangleAlert size={14} />
      );

    return (
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          padding: "7px 11px",
          borderRadius: "999px",
          background: style.bg,
          color: style.color,
          border: `1px solid ${style.border}`,
          fontWeight: 700,
          fontSize: "12px"
        }}
      >
        {icon}
        {label}
      </span>
    );
  };

  const LabChip = ({ status }) => {
    const style = labStatusColor(status);
    const icon =
      status === "Complete" ? (
        <CircleCheckBig size={14} />
      ) : status === "In Progress" ? (
        <FlaskConical size={14} />
      ) : (
        <ClipboardList size={14} />
      );

    return (
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          padding: "7px 11px",
          borderRadius: "999px",
          background: style.bg,
          color: style.color,
          border: `1px solid ${style.border}`,
          fontWeight: 700,
          fontSize: "12px"
        }}
      >
        {icon}
        {status}
      </span>
    );
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const DocumentsView = () => (
    <div style={{ display: "grid", gap: "16px" }}>
      {suppliersData.map((supplier) => (
        <div key={supplier.name} style={styles.card}>
          <div
            style={{
              marginBottom: "16px",
              display: "flex",
              alignItems: "center",
              gap: 10
            }}
          >
            <Factory size={18} color="#344054" />
            <div>
              <h2
                style={{
                  margin: 0,
                  fontSize: "22px",
                  letterSpacing: "-0.02em",
                  color: "#101828"
                }}
              >
                {supplier.name}
              </h2>
              <p style={{ margin: "6px 0 0 0", color: "#667085" }}>
                Products: {supplier.products.join(", ")}
              </p>
            </div>
          </div>

          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead>
                <tr style={{ textAlign: "left", borderBottom: "1px solid #eaecf0" }}>
                  <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                    Document
                  </th>
                  <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                    Status
                  </th>
                  <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                    Confidence
                  </th>
                  <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                    Verified at
                  </th>
                  <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                    Verified via
                  </th>
                </tr>
              </thead>
              <tbody>
                {supplier.documents.map((doc) => {
                  const confidence = confidenceForDoc(
                    doc.verifiedAt,
                    doc.verifiedVia
                  );
                  return (
                    <tr key={doc.name} style={{ borderBottom: "1px solid #f2f4f7" }}>
                      <td style={{ padding: "12px 8px", color: "#101828", fontWeight: 600 }}>
                        {doc.name}
                      </td>
                      <td style={{ padding: "12px 8px" }}>
                        <FileChip status={doc.status} />
                      </td>
                      <td style={{ padding: "12px 8px" }}>
                        <ConfidenceChip label={confidence} />
                      </td>
                      <td style={{ padding: "12px 8px", color: "#475467" }}>
                        {doc.verifiedAt ?? "Not yet verified"}
                      </td>
                      <td style={{ padding: "12px 8px", color: "#475467" }}>
                        {doc.verifiedVia ?? "Awaiting review / supplier follow-up"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );

  const SuppliersView = () => (
    <div style={{ display: "grid", gap: "16px" }}>
      {suppliersData.map((supplier) => (
        <div key={supplier.name} style={styles.card}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "14px",
              flexWrap: "wrap",
              alignItems: "center"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Factory size={18} color="#344054" />
              <div>
                <h2
                  style={{
                    margin: 0,
                    fontSize: "22px",
                    letterSpacing: "-0.02em",
                    color: "#101828"
                  }}
                >
                  {supplier.name}
                </h2>
                <p style={{ margin: "6px 0 0 0", color: "#667085" }}>
                  Related products: {supplier.products.join(", ")}
                </p>
              </div>
            </div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <span style={styles.chipNeutral}>
                <Files size={14} /> {supplier.documents.length} documents
              </span>
            </div>
          </div>
          <div style={{ ...styles.tableWrap, marginTop: "14px" }}>
            <table style={styles.table}>
              <thead>
                <tr style={{ textAlign: "left", borderBottom: "1px solid #eaecf0" }}>
                  <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                    Document
                  </th>
                  <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                    Status
                  </th>
                  <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                    Confidence
                  </th>
                </tr>
              </thead>
              <tbody>
                {supplier.documents.map((doc) => {
                  const confidence = confidenceForDoc(
                    doc.verifiedAt,
                    doc.verifiedVia
                  );
                  return (
                    <tr key={doc.name} style={{ borderBottom: "1px solid #f2f4f7" }}>
                      <td style={{ padding: "12px 8px", color: "#101828", fontWeight: 600 }}>
                        {doc.name}
                      </td>
                      <td style={{ padding: "12px 8px" }}>
                        <FileChip status={doc.status} />
                      </td>
                      <td style={{ padding: "12px 8px" }}>
                        <ConfidenceChip label={confidence} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );

  const ProductsView = () => (
    <div style={{ display: "grid", gap: "16px" }}>
      {productsData.map((product) => {
        const verifiedCount = product.documentFiles.filter(
          (f) => f.status === "Verified"
        ).length;
        const missingCount = product.documentFiles.filter(
          (f) => f.status === "Missing"
        ).length;
        const score = Math.max(
          35,
          Math.min(
            98,
            Math.round((verifiedCount / product.documentFiles.length) * 100)
          )
        );
        const riskLevel =
          missingCount >= 2 ? "High" : missingCount === 1 ? "Medium" : "Low";

        return (
          <div key={product.id} style={styles.card}>
            <div
              style={{
                marginBottom: "14px",
                display: "flex",
                justifyContent: "space-between",
                gap: "14px",
                flexWrap: "wrap",
                alignItems: "start"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Package size={18} color="#344054" />
                <div>
                  <h2
                    style={{
                      margin: 0,
                      fontSize: "22px",
                      letterSpacing: "-0.02em",
                      color: "#101828"
                    }}
                  >
                    {product.name}
                  </h2>
                  <p style={{ margin: "6px 0 0 0", color: "#667085" }}>
                    {product.supplier} • SKU: {product.sku}
                  </p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <span style={styles.chipNeutral}>
                  <ShieldCheck size={14} /> Compliance score: {score}%
                </span>
                <span
                  style={{
                    background:
                      riskLevel === "High"
                        ? "#fef3f2"
                        : riskLevel === "Medium"
                          ? "#fff4e5"
                          : "#ecfdf3",
                    color:
                      riskLevel === "High"
                        ? "#b42318"
                        : riskLevel === "Medium"
                          ? "#b54708"
                          : "#027a48",
                    border: `1px solid ${
                      riskLevel === "High"
                        ? "#fecdca"
                        : riskLevel === "Medium"
                          ? "#fed7aa"
                          : "#abefc6"
                    }`,
                    borderRadius: "999px",
                    padding: "8px 12px",
                    fontSize: "13px",
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px"
                  }}
                >
                  <TriangleAlert size={14} /> Risk level: {riskLevel}
                </span>
              </div>
            </div>

            <div style={{ marginBottom: "18px" }}>
              <h3
                style={{
                  fontSize: "15px",
                  margin: "0 0 10px 0",
                  color: "#344054",
                  letterSpacing: "-0.01em",
                  display: "flex",
                  alignItems: "center",
                  gap: 8
                }}
              >
                <ClipboardList size={15} /> Mandatory tests
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {product.mandatoryTests.map((test) => (
                  <span
                    key={test}
                    style={{
                      background: "#f2f4f7",
                      borderRadius: "999px",
                      padding: "8px 12px",
                      fontSize: "14px",
                      color: "#344054",
                      fontWeight: 600,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6
                    }}
                  >
                    <FlaskConical size={14} /> {test}
                  </span>
                ))}
              </div>
            </div>

            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr style={{ textAlign: "left", borderBottom: "1px solid #eaecf0" }}>
                    <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                      File
                    </th>
                    <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                      Type
                    </th>
                    <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                      Status
                    </th>
                    <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                      Confidence
                    </th>
                    <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                      Source
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {product.documentFiles.map((file) => {
                    const confidence = confidenceForDoc(
                      file.verifiedAt,
                      file.verifiedVia
                    );
                    return (
                      <tr key={file.name} style={{ borderBottom: "1px solid #f2f4f7" }}>
                        <td style={{ padding: "12px 8px", color: "#101828", fontWeight: 600 }}>
                          {file.name}
                        </td>
                        <td style={{ padding: "12px 8px", color: "#475467" }}>
                          {file.type}
                        </td>
                        <td style={{ padding: "12px 8px" }}>
                          <FileChip status={file.status} />
                        </td>
                        <td style={{ padding: "12px 8px" }}>
                          <ConfidenceChip label={confidence} />
                        </td>
                        <td style={{ padding: "12px 8px", color: "#475467" }}>
                          {file.verifiedAt ?? "Not yet verified"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </div>
  );

  const TestingView = () => (
    <div style={{ display: "grid", gap: "16px" }}>
      <div style={styles.card}>
        <div style={{ display: "grid", gap: "8px" }}>
          <h2
            style={{
              margin: 0,
              fontSize: "22px",
              letterSpacing: "-0.02em",
              color: "#101828",
              display: "flex",
              alignItems: "center",
              gap: 10
            }}
          >
            <FlaskConical size={20} /> Additional Lab Testing
          </h2>
          <p style={{ margin: 0, color: "#667085", lineHeight: 1.6 }}>
            This section shows additional tests requested beyond the supplier
            file, their current status, and attached reports once testing is
            completed by the V-Trust lab.
          </p>
        </div>
      </div>

      <div style={styles.card}>
        <div style={styles.tableWrap}>
          <table style={styles.table}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "1px solid #eaecf0" }}>
                <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                  Test
                </th>
                <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                  Product
                </th>
                <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                  Reason
                </th>
                <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                  Lab
                </th>
                <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                  Requested
                </th>
                <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                  Status
                </th>
                <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                  Report
                </th>
              </tr>
            </thead>
            <tbody>
              {labTestsData.map((test) => (
                <tr key={test.id} style={{ borderBottom: "1px solid #f2f4f7" }}>
                  <td style={{ padding: "12px 8px", color: "#101828", fontWeight: 600 }}>
                    {test.testName}
                  </td>
                  <td style={{ padding: "12px 8px", color: "#475467" }}>
                    <div>{test.productName}</div>
                    <div style={{ color: "#98a2b3", fontSize: "13px", marginTop: "4px" }}>
                      {test.supplier}
                    </div>
                  </td>
                  <td style={{ padding: "12px 8px", color: "#475467", lineHeight: 1.5 }}>
                    {test.reason}
                  </td>
                  <td style={{ padding: "12px 8px", color: "#475467" }}>{test.lab}</td>
                  <td style={{ padding: "12px 8px", color: "#475467" }}>
                    {test.requestedOn}
                  </td>
                  <td style={{ padding: "12px 8px" }}>
                    <LabChip status={test.status} />
                  </td>
                  <td style={{ padding: "12px 8px" }}>
                    {test.status === "Complete" ? (
                      <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
                        <span
                          style={{
                            color: "#027a48",
                            fontWeight: 600,
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6
                          }}
                        >
                          <FileBadge size={14} /> {test.reportName}
                        </span>
                        <button style={styles.button}>
                          <ExternalLink size={14} /> View Report
                        </button>
                      </div>
                    ) : (
                      <span style={{ color: "#98a2b3" }}>Pending</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const DashboardView = () => {
    const verifiedCount = selectedProduct.documentFiles.filter(
      (f) => f.status === "Verified"
    ).length;
    const missingCount = selectedProduct.documentFiles.filter(
      (f) => f.status === "Missing"
    ).length;
    const complianceScore = Math.max(
      35,
      Math.min(
        98,
        Math.round((verifiedCount / selectedProduct.documentFiles.length) * 100)
      )
    );
    const riskLevel =
      missingCount >= 2 ? "High" : missingCount === 1 ? "Medium" : "Low";

    return (
      <>
        <div
          className="stats-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "14px",
            marginBottom: "16px"
          }}
        >
          <StatCard
            label="Products in Review"
            value={productsInReview}
            icon={<Package size={16} />}
          />
          <StatCard
            label="Missing Documents"
            value={missingDocs}
            icon={<TriangleAlert size={16} />}
          />
          <StatCard
            label="Ready / Complete"
            value={completed}
            icon={<CircleCheckBig size={16} />}
          />
        </div>

        <div
          className="dashboard-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: "16px",
            alignItems: "start"
          }}
        >
          <div style={{ display: "grid", gap: "10px" }}>
            {productsData.map((product) => (
              <div
                key={product.id}
                style={{
                  ...styles.card,
                  padding: "16px 18px",
                  border:
                    selectedId === product.id
                      ? "1px solid #c7d7fe"
                      : "1px solid #eaecf0",
                  cursor: "pointer"
                }}
                onClick={() => setSelectedId(product.id)}
                className="product-card"
              >
                <div
                  className="product-card-inner"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "minmax(0,1fr)",
                    alignItems: "start",
                    gap: "10px"
                  }}
                >
                  <div>
                    <h3
                      style={{
                        margin: 0,
                        fontSize: "18px",
                        color: "#1d2939",
                        lineHeight: 1.25,
                        letterSpacing: "-0.02em",
                        display: "flex",
                        alignItems: "center",
                        gap: 8
                      }}
                    >
                      <Package size={16} /> {product.name}
                    </h3>
                    <p style={{ margin: "6px 0 0 0", color: "#667085", fontSize: "15px" }}>
                      {product.supplier}
                    </p>
                    <p style={{ margin: "4px 0 0 0", color: "#98a2b3", fontSize: "13px" }}>
                      SKU: {product.sku} • {product.country}
                    </p>
                  </div>

                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
                    <span style={styles.compactStatus(product.status)}>
                      {product.status === "Complete" ? (
                        <CircleCheckBig size={12} />
                      ) : product.status === "Missing Tests" ? (
                        <TriangleAlert size={12} />
                      ) : (
                        <SearchCheck size={12} />
                      )}
                      {product.status}
                    </span>

                    <button style={styles.button} onClick={() => setSelectedId(product.id)}>
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ ...styles.card, alignSelf: "start" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "start",
                gap: "12px",
                marginBottom: "16px",
                flexWrap: "wrap"
              }}
            >
              <div>
                <div style={{ color: "#667085", fontSize: "14px" }}>
                  Selected Product
                </div>
                <h2
                  style={{
                    margin: "8px 0 0 0",
                    fontSize: "22px",
                    lineHeight: 1.2,
                    letterSpacing: "-0.02em",
                    display: "flex",
                    alignItems: "center",
                    gap: 10
                  }}
                >
                  <Package size={18} /> {selectedProduct.name}
                </h2>
                <p style={{ margin: "8px 0 0 0", color: "#667085", lineHeight: 1.5 }}>
                  {selectedProduct.supplier}
                </p>
              </div>

              <span style={styles.compactStatus(selectedProduct.status)}>
                {selectedProduct.status === "Complete" ? (
                  <CircleCheckBig size={12} />
                ) : selectedProduct.status === "Missing Tests" ? (
                  <TriangleAlert size={12} />
                ) : (
                  <SearchCheck size={12} />
                )}
                {selectedProduct.status}
              </span>
            </div>

            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "16px" }}>
              <span style={styles.chipNeutral}>
                <ShieldCheck size={14} /> Compliance score: {complianceScore}%
              </span>
              <span
                style={{
                  background:
                    riskLevel === "High"
                      ? "#fef3f2"
                      : riskLevel === "Medium"
                        ? "#fff4e5"
                        : "#ecfdf3",
                  color:
                    riskLevel === "High"
                      ? "#b42318"
                      : riskLevel === "Medium"
                        ? "#b54708"
                        : "#027a48",
                  border: `1px solid ${
                    riskLevel === "High"
                      ? "#fecdca"
                      : riskLevel === "Medium"
                        ? "#fed7aa"
                        : "#abefc6"
                  }`,
                  borderRadius: "999px",
                  padding: "8px 12px",
                  fontSize: "13px",
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px"
                }}
              >
                <TriangleAlert size={14} /> Risk level: {riskLevel}
              </span>
            </div>

            <div style={{ marginBottom: "18px" }}>
              <h3
                style={{
                  fontSize: "15px",
                  margin: "0 0 10px 0",
                  color: "#344054",
                  letterSpacing: "-0.01em",
                  display: "flex",
                  alignItems: "center",
                  gap: 8
                }}
              >
                <ClipboardList size={15} /> Documentation Checklist
              </h3>
              <DocRow label="Declaration of Conformity" ok={selectedProduct.docs.doc} />
              <DocRow label="Test Report" ok={selectedProduct.docs.testReport} />
              <DocRow label="Labeling / Marking" ok={selectedProduct.docs.labeling} />
              <DocRow label="User Manual" ok={selectedProduct.docs.userManual} />
            </div>

            <div style={{ marginBottom: "18px" }}>
              <h3
                style={{
                  fontSize: "15px",
                  margin: "0 0 10px 0",
                  color: "#344054",
                  letterSpacing: "-0.01em",
                  display: "flex",
                  alignItems: "center",
                  gap: 8
                }}
              >
                <FileSearch size={15} /> Standards Referenced
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {selectedProduct.standards.map((item) => (
                  <span
                    key={item}
                    style={{
                      background: "#f2f4f7",
                      borderRadius: "999px",
                      padding: "8px 12px",
                      fontSize: "14px",
                      color: "#344054",
                      fontWeight: 600,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6
                    }}
                  >
                    <FileBadge size={14} /> {item}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: "18px" }}>
              <h3
                style={{
                  fontSize: "15px",
                  margin: "0 0 10px 0",
                  color: "#344054",
                  letterSpacing: "-0.01em",
                  display: "flex",
                  alignItems: "center",
                  gap: 8
                }}
              >
                <ShieldCheck size={15} /> Document verification details
              </h3>
              <div style={styles.tableWrap}>
                <table style={{ ...styles.table, minWidth: "620px" }}>
                  <thead>
                    <tr style={{ textAlign: "left", borderBottom: "1px solid #eaecf0" }}>
                      <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                        Document
                      </th>
                      <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                        Status
                      </th>
                      <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                        Confidence
                      </th>
                      <th style={{ padding: "10px 8px", color: "#667085", fontWeight: 600 }}>
                        Source
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedProduct.documentFiles.map((file) => {
                      const confidence = confidenceForDoc(
                        file.verifiedAt,
                        file.verifiedVia
                      );
                      return (
                        <tr key={file.name} style={{ borderBottom: "1px solid #f2f4f7" }}>
                          <td style={{ padding: "12px 8px", color: "#101828", fontWeight: 600 }}>
                            {file.name}
                          </td>
                          <td style={{ padding: "12px 8px" }}>
                            <FileChip status={file.status} />
                          </td>
                          <td style={{ padding: "12px 8px" }}>
                            <ConfidenceChip label={confidence} />
                          </td>
                          <td style={{ padding: "12px 8px", color: "#475467" }}>
                            {file.verifiedAt ?? "Not yet verified"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div style={{ marginBottom: "18px" }}>
              <h3
                style={{
                  fontSize: "15px",
                  margin: "0 0 10px 0",
                  color: "#344054",
                  letterSpacing: "-0.01em",
                  display: "flex",
                  alignItems: "center",
                  gap: 8
                }}
              >
                <TriangleAlert size={15} /> Risks / Gaps
              </h3>
              {selectedProduct.risks.length > 0 ? (
                <div style={{ display: "grid", gap: "10px" }}>
                  {selectedProduct.risks.map((risk) => (
                    <div
                      key={risk}
                      style={{
                        background: "#fff7ed",
                        color: "#9a3412",
                        border: "1px solid #fed7aa",
                        borderRadius: "12px",
                        padding: "12px 14px",
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        gap: 8
                      }}
                    >
                      <TriangleAlert size={15} /> {risk}
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  style={{
                    background: "#ecfdf3",
                    color: "#027a48",
                    border: "1px solid #abefc6",
                    borderRadius: "12px",
                    padding: "12px 14px",
                    fontWeight: 600,
                    display: "flex",
                    alignItems: "center",
                    gap: 8
                  }}
                >
                  <CircleCheckBig size={15} /> No major gaps flagged in current review
                </div>
              )}
            </div>

            <div style={{ marginBottom: "20px" }}>
              <h3
                style={{
                  fontSize: "15px",
                  margin: "0 0 10px 0",
                  color: "#344054",
                  letterSpacing: "-0.01em",
                  display: "flex",
                  alignItems: "center",
                  gap: 8
                }}
              >
                <ClipboardList size={15} /> Review Notes
              </h3>
              <div
                style={{
                  background: "#f8fafc",
                  border: "1px solid #eaecf0",
                  borderRadius: "12px",
                  padding: "14px",
                  color: "#475467",
                  lineHeight: 1.6
                }}
              >
                {selectedProduct.notes}
              </div>
            </div>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <button style={styles.primaryButton}>Send for Testing</button>
              <button style={styles.secondaryButton}>
                Check status of requested files
              </button>
              <button style={styles.secondaryButton}>Mark Review Complete</button>
            </div>
          </div>
        </div>
      </>
    );
  };

  const renderContent = () => {
    if (activeMenu === "Documents") return <DocumentsView />;
    if (activeMenu === "Suppliers") return <SuppliersView />;
    if (activeMenu === "Products") return <ProductsView />;
    if (activeMenu === "Testing") return <TestingView />;
    return <DashboardView />;
  };

  const menuItems = ["Dashboard", "Products", "Documents", "Testing", "Suppliers"];

  return (
    <div style={styles.page}>
      <style>{`
        * { box-sizing: border-box; }
        .layout-grid {
          display: grid;
          grid-template-columns: 260px 1fr;
          min-height: 100vh;
        }
        .sidebar {
          background: #111827;
          color: #ffffff;
          padding: 26px 18px;
          display: flex;
          flex-direction: column;
          gap: 24px;
          position: sticky;
          top: 0;
          height: 100vh;
        }
        .main-area {
          padding: 24px;
        }
        .mobile-only { display: none; }
        .desktop-only { display: block; }
        .header-card {
          margin-bottom: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }
        .header-actions {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }
        .product-card {
          min-width: 0;
        }
        .product-card-inner {
          display: grid;
          grid-template-columns: minmax(0,1fr);
          align-items: start;
          gap: 10px;
        }
        @media (max-width: 980px) {
          .layout-grid {
            grid-template-columns: 1fr;
          }
          .sidebar {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            width: 280px;
            transform: translateX(-100%);
            transition: transform 0.25s ease;
            z-index: 40;
            height: 100vh;
          }
          .sidebar.open {
            transform: translateX(0);
          }
          .sidebar-overlay {
            position: fixed;
            inset: 0;
            background: rgba(15, 23, 42, 0.45);
            z-index: 35;
          }
          .mobile-only {
            display: flex;
          }
          .desktop-only {
            display: none;
          }
          .main-area {
            padding: 16px;
          }
          .header-card {
            padding: 18px !important;
            margin-bottom: 16px;
          }
          .stats-grid {
            grid-template-columns: 1fr !important;
          }
          .dashboard-grid {
            grid-template-columns: 1fr !important;
          }
          .product-card button {
            width: 100%;
          }
          .header-actions {
            width: 100%;
          }
          .header-actions button {
            flex: 1 1 100%;
            justify-content: center;
          }
        }
        @media (min-width: 981px) and (max-width: 1320px) {
          .product-card button {
            width: auto;
            margin-top: 0;
          }
        }
        @media (max-width: 640px) {
          .main-area {
            padding: 12px;
          }
          .header-card {
            gap: 12px;
          }
          .stat-card {
            padding: 18px !important;
          }
        }
      `}</style>

      <div style={styles.mobileTopBar} className="mobile-only">
        <button
          onClick={() => setMobileMenuOpen(true)}
          style={{
            background: "transparent",
            border: "none",
            color: "#fff",
            padding: 0,
            display: "flex",
            alignItems: "center"
          }}
        >
          <Menu size={22} />
        </button>
        <div style={{ fontWeight: 700, letterSpacing: "-0.02em" }}>
          Compliance Hub
        </div>
        <div style={{ width: 22 }} />
      </div>

      {mobileMenuOpen && (
        <div className="sidebar-overlay" onClick={closeMobileMenu} />
      )}

      <div className="layout-grid">
        <aside className={`sidebar ${mobileMenuOpen ? "open" : ""}`}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <div>
              <div
                style={{
                  fontSize: "13px",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  opacity: 0.7
                }}
              >
                Client Workspace
              </div>
              <h2
                style={{
                  margin: "10px 0 0 0",
                  fontSize: "22px",
                  lineHeight: 1.2,
                  letterSpacing: "-0.02em",
                  display: "flex",
                  alignItems: "center",
                  gap: 8
                }}
              >
                <ShieldCheck size={18} /> Compliance Hub
              </h2>
            </div>
            <button
              onClick={closeMobileMenu}
              className="mobile-only"
              style={{
                background: "transparent",
                border: "none",
                color: "#fff",
                padding: 0
              }}
            >
              <X size={20} />
            </button>
          </div>

          <div style={{ display: "grid", gap: "6px" }}>
            {menuItems.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setActiveMenu(item);
                  closeMobileMenu();
                }}
                style={{
                  textAlign: "left",
                  padding: "12px 14px",
                  borderRadius: "10px",
                  border: "none",
                  cursor: "pointer",
                  background:
                    activeMenu === item
                      ? "rgba(255,255,255,0.10)"
                      : "transparent",
                  color: "#ffffff",
                  fontWeight: activeMenu === item ? 700 : 500,
                  fontSize: "14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px"
                }}
              >
                <span
                  style={{
                    opacity: 0.95,
                    display: "inline-flex",
                    alignItems: "center"
                  }}
                >
                  {iconForMenu(item)}
                </span>
                <span>{item}</span>
              </button>
            ))}
          </div>

          <div
            style={{
              marginTop: "auto",
              background: "rgba(255,255,255,0.06)",
              borderRadius: "14px",
              padding: "16px",
              border: "1px solid rgba(255,255,255,0.08)"
            }}
          >
            <div
              style={{
                fontSize: "12px",
                opacity: 0.72,
                textTransform: "uppercase",
                letterSpacing: "0.08em"
              }}
            >
              Trista Imports BV
            </div>
            <div
              style={{
                fontWeight: 700,
                marginTop: "8px",
                fontSize: "18px",
                lineHeight: 1.3,
                letterSpacing: "-0.02em",
                display: "flex",
                alignItems: "center",
                gap: 8
              }}
            >
              <ShieldCheck size={16} /> DoC analysis & pre-check
            </div>
          </div>
        </aside>

        <main className="main-area">
          <div style={{ ...styles.card }} className="header-card">
            <div>
              <div style={{ color: "#667085", fontSize: "13px", fontWeight: 500 }}>
                Welcome back
              </div>
              <h1 style={styles.pageTitle}>{activeMenu}</h1>
            </div>

            <div className="header-actions">
              <button style={styles.secondaryButton}>
                <Download size={14} /> Export Summary
              </button>
              <button style={styles.primaryButton}>
                <Files size={14} /> Supplier Follow-up
              </button>
            </div>
          </div>

          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;