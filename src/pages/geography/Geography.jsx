import Geog from "./Geog";
import { Box, useTheme } from "@mui/material";
export default function Geography() {
  const theme = useTheme();
  return (
    <Box
      sx={{
        height: "75vh",
        border: `1px solid ${theme.palette.text.primary}`,
        borderRadius: "8px",
      }}
    >
      <Geog theme={theme} />
    </Box>
  );
}
