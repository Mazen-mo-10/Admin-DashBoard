import { Pie } from "./Pie";
import { Box, useTheme } from "@mui/material";
export default function PieChart() {
  const theme = useTheme();
  return (
    <Box sx={{ height: "75vh" }}>
      <Pie theme={theme} />
    </Box>
  );
}
