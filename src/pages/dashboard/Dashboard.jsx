import Row1 from "./row1/Row1";
import Row2 from "./row2/Row2";
import Row3 from "./row3/Row3";
import { Box, Stack } from "@mui/material";
import Button from "@mui/material/Button";
import { DownloadOutlined } from "@mui/icons-material";
import Header from "../../components/Header";
export default function Dashboard() {
  return (
    <div>
      <Stack
        direction={"row"}
        justifyContent="space-between"
        alignItems="center"
      >
        <Header title="DASHBOARD" subTitle="Welcome to your dashboard" />
        <Box sx={{ textAlign: "right", mb: 1.3 }}>
          <Button
            variant="contained"
            color="primary"
            sx={{ padding: "6px 8px", textTransform: "capitalize" }}
          >
            <DownloadOutlined />
            Download Reports
          </Button>
        </Box>
      </Stack>
      <Row1 />
      <Row2 />
      <Row3 />
    </div>
  );
}
