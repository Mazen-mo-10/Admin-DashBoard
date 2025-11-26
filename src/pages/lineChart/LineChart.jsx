import Header from "../../components/Header";
import Line from "./Line";
import { Box } from "@mui/material";
export default function LineChart() {
  return (
    <Box>
      <Header title="LINE CHART" subTitle="Line Chart Visualization" />
      <Line />
    </Box>
  );
}
