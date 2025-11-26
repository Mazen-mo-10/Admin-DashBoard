import { ResponsiveBar } from "@nivo/bar";
import { Box, useTheme } from "@mui/material";
const dataSite = [
  {
    id: 1,
    team: "Backend Development",
    members: 8000,
    avgSalary: 4500,
    totalBudget: 3600,
  },
  {
    id: 2,
    team: "Frontend Development",
    members: 1000,
    avgSalary: 780,
    totalBudget: 7800,
  },
  {
    id: 3,
    team: "UI/UX Design",
    members: 4000,
    avgSalary: 3200,
    totalBudget: 12800,
  },
  {
    id: 4,
    team: "Marketing",
    members: 6000,
    avgSalary: 2800,
    totalBudget: 16800,
  },
  {
    id: 5,
    team: "Human Resources (HR)",
    members: 3000,
    avgSalary: 2500,
    totalBudget: 7500,
  },
  {
    id: 6,
    team: "Quality Assurance (QA)",
    members: 4000,
    avgSalary: 3000,
    totalBudget: 15000,
  },
];

export const Bar = ({ isDashBoard = false }) => {
  const theme = useTheme();
  return (
    <Box sx={{ height: isDashBoard ? "300px" : "75vh" }}>
      <ResponsiveBar
        data={dataSite}
        keys={["members", "avgSalary", "totalBudget"]}
        indexBy="team"
        labelSkipWidth={12}
        labelSkipHeight={12}
        colors={{ scheme: "red_yellow_green" }}
        legends={[
          {
            dataFrom: "keys",
            anchor: "bottom-right",
            direction: "column",
            translateX: 120,
            itemsSpacing: 3,
            itemWidth: 100,
            itemHeight: 16,
          },
        ]}
        axisBottom={{
          legend: isDashBoard ? null : "Our Teams",
          tickRotation: isDashBoard ? 15 : 0,
          legendOffset: 40,
        }}
        axisLeft={{ legend: "", legendOffset: -40 }}
        margin={{ top: 50, right: 130, bottom: 50, left: 60 }}
        theme={{
          text: {
            fontSize: 11,
            fill: theme.palette.text.primary,
            outlineWidth: 0,
            outlineColor: "#ffffff",
          },
          axis: {
            domain: {
              line: {
                stroke: theme.palette.divider,
                strokeWidth: 1,
              },
            },
            legend: {
              text: {
                fontSize: 12,
                fill: theme.palette.text.primary,
                outlineWidth: 0,
                outlineColor: "#ffffff",
              },
            },
            ticks: {
              line: {
                stroke: theme.palette.divider,
                strokeWidth: 1,
              },
              text: {
                fontSize: 11,
                fill: theme.palette.text.primary,
                outlineWidth: 0,
                outlineColor: "#ffffff",
              },
            },
          },
          grid: {
            line: {
              stroke: theme.palette.divider,
              strokeWidth: 1,
            },
          },
          legends: {
            title: {
              text: {
                fontSize: 11,
                fill: theme.palette.text.primary,
                outlineWidth: 0,
                outlineColor: "#ffffff",
              },
            },
            text: {
              fontSize: 11,
              fill: theme.palette.text.primary,
              outlineWidth: 0,
              outlineColor: "#ffffff",
            },
            ticks: {
              line: {},
              text: {
                fontSize: 10,
                fill: theme.palette.text.primary,
                outlineWidth: 0,
                outlineColor: "#ffffff",
              },
            },
          },
          annotations: {
            text: {
              fontSize: 13,
              fill: theme.palette.text.primary,
              outlineWidth: 2,
              outlineColor: "#ffffff",
              outlineOpacity: 1,
            },
            link: {
              stroke: "#000000",
              strokeWidth: 1,
              outlineWidth: 2,
              outlineColor: "#ffffff",
              outlineOpacity: 1,
            },
            outline: {
              stroke: "#000000",
              strokeWidth: 2,
              outlineWidth: 2,
              outlineColor: "#ffffff",
              outlineOpacity: 1,
            },
            symbol: {
              fill: "#000000",
              outlineWidth: 2,
              outlineColor: "#ffffff",
              outlineOpacity: 1,
            },
          },
          tooltip: {
            // @ts-ignore
            wrapper: {},
            container: {
              background: theme.palette.background.default,
              color: theme.palette.text.primary,
              fontSize: 12,
            },
            basic: {},
            chip: {},
            table: {},
            tableCell: {},
            tableCellValue: {},
          },
        }}
      />
    </Box>
  );
};
