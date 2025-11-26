import React, { useState, useMemo } from "react";
import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import CustomToolbar from "./CustomToolbar";
import { columns as originalColumns, rows as originalRows } from "./data";
import Header from "../../components/Header";

// Helper: CSV export
function downloadCSV(filename, text) {
  const blob = new Blob([text], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export default function Contacts() {
  // keep columns in state so we can toggle hide/show
  const [columns, setColumns] = useState(
    originalColumns.map((c) => ({ ...c, hide: !!c.hide })) // ensure hide exists
  );
  const [rows] = useState(originalRows);
  const [search, setSearch] = useState("");
  const [density, setDensity] = useState("standard"); // compact / standard / comfortable

  // map density -> rowHeight (you can tune numbers)
  const rowHeight = useMemo(() => {
    if (density === "compact") return 32;
    if (density === "comfortable") return 64;
    return 48; // standard
  }, [density]);

  // toggle column visibility
  const toggleColumn = (field) => {
    setColumns((prev) =>
      prev.map((c) => (c.field === field ? { ...c, hide: !c.hide } : c))
    );
  };

  // simple search filter over all fields
  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) => JSON.stringify(r).toLowerCase().includes(q));
  }, [rows, search]);

  // export CSV of current filtered rows and visible columns
  const exportCSV = () => {
    const visibleCols = columns.filter((c) => !c.hide);
    const header = visibleCols
      .map((c) => `"${(c.headerName || c.field).replace(/"/g, '""')}"`)
      .join(",");
    const lines = filteredRows.map((r) =>
      visibleCols
        .map((c) => {
          const val = r[c.field] ?? "";
          return `"${String(val).replace(/"/g, '""')}"`;
        })
        .join(",")
    );
    const csv = [header, ...lines].join("\n");
    downloadCSV("export.csv", csv);
  };

  return (
    <Box sx={{ height: 650, width: "98%", mx: "auto" }}>
      {/* toolbar above grid */}
      <Header title="Contacts" subTitle="Contacts Information" />

      <CustomToolbar
        onSearch={setSearch}
        // @ts-ignore
        columns={columns}
        onToggleColumn={toggleColumn}
        onSetDensity={setDensity}
        onExportCSV={exportCSV}
      />

      <Box sx={{ height: `calc(100% - 64px)`, mt: 1 }}>
        <DataGrid
          rows={filteredRows}
          // @ts-ignore
          columns={columns}
          pageSizeOptions={[10, 25, 50, 100]}
          initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
          disableSelectionOnClick
          rowHeight={rowHeight}
          sx={{ height: "100%" }}
        />
      </Box>
    </Box>
  );
}
