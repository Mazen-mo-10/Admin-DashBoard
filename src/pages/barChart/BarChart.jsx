import { Box, useTheme } from "@mui/material";
import { Bar } from "./Bar";
export default function BarChart() {
  const theme = useTheme();
  return (
    <Box sx={{ height: "75vh" }}>
      <Bar theme={theme} />
    </Box>
  );
}
