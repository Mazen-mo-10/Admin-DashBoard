import { DataGrid } from "@mui/x-data-grid";

import { Box } from "@mui/material";
import { columns, rows } from "./data";
import Header from "../../components/Header";

const Invoices = () => {
  return (
    <Box sx={{ height: 650, width: "98%", mx: "auto" }}>
      <Header title="Invoices" subTitle="List of Invoices Balances" />
      <DataGrid
        checkboxSelection
        rows={rows}
        // @ts-ignore
        columns={columns}
      />
    </Box>
  );
};

export default Invoices;
