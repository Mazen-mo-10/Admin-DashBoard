import { Box, useTheme } from "@mui/material";
import Line from "./Line";

export default function LineChart() {
  const theme = useTheme();
  return (
    <Box sx={{ height: "75vh" }}>
      <Line theme={theme} />
    </Box>
  );
}
