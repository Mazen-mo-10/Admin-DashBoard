import Header from "../../components/Header";
import { Pie } from "./Pie";
import { Box } from "@mui/material";
export default function PieChart() {
  return (
    <Box>
      <Header title="PIE CHART" subTitle="Pie Chart Visualization" />
      <Pie />
    </Box>
  );
}
