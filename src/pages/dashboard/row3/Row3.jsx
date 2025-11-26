import React from "react";
import { Box, Paper, Stack, Typography, useTheme } from "@mui/material";
import { Pie } from "../../pieChart/Pie";
import Line from "../../lineChart/Line";
import { Bar } from "../../barChart/Bar";
import Geog from "../../geography/Geog";
export default function Row3() {
  const theme = useTheme();
  return (
    <Stack direction={"row"} flexWrap={"wrap"} mt={2} gap={1.5}>
      <Paper sx={{ flexGrow: 1, minWidth: "400px", width: "28%" }}>
        <Typography
          fontWeight="600"
          color={theme.palette.secondary.main}
          variant="h6"
          sx={{ padding: "30px 30px 0px 30px" }}
        >
          Campaign
        </Typography>

        <Pie isDashBoard={true} />

        <Typography variant="h6" align="center" sx={{ mt: "15px" }}>
          $48,352 revenue generated
        </Typography>
        <Typography variant="body2" px={0.7} pb={3} align="center">
          Includes extra misc expenditures and costs
        </Typography>
      </Paper>
      <Paper sx={{ flexGrow: 1, minWidth: "400px", width: "33%" }}>
        <Typography
          fontWeight="600"
          color={theme.palette.secondary.main}
          variant="h6"
          sx={{ padding: "30px 30px 0px 30px" }}
        >
          Campaign
        </Typography>

        <Bar isDashBoard={true} />
      </Paper>
      <Paper sx={{ flexGrow: 1, minWidth: "400px", width: "33%" }}>
        <Geog isDashBoard={true} />
      </Paper>
    </Stack>
  );
}
