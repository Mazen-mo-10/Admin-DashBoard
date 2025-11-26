import { ResponsiveLine } from "@nivo/line";
import { Box, useTheme } from "@mui/material";
const dataSite = [
  {
    id: "japan",
    data: [
      {
        x: "plane",
        y: 47,
      },
      {
        x: "helicopter",
        y: 226,
      },
      {
        x: "boat",
        y: 282,
      },
      {
        x: "train",
        y: 172,
      },
      {
        x: "subway",
        y: 23,
      },
      {
        x: "bus",
        y: 75,
      },
      {
        x: "car",
        y: 233,
      },
      {
        x: "moto",
        y: 41,
      },
      {
        x: "bicycle",
        y: 80,
      },
      {
        x: "horse",
        y: 85,
      },
      {
        x: "skateboard",
        y: 184,
      },
      {
        x: "others",
        y: 287,
      },
    ],
  },
  {
    id: "france",
    data: [
      {
        x: "plane",
        y: 36,
      },
      {
        x: "helicopter",
        y: 177,
      },
      {
        x: "boat",
        y: 91,
      },
      {
        x: "train",
        y: 200,
      },
      {
        x: "subway",
        y: 212,
      },
      {
        x: "bus",
        y: 68,
      },
      {
        x: "car",
        y: 226,
      },
      {
        x: "moto",
        y: 284,
      },
      {
        x: "bicycle",
        y: 251,
      },
      {
        x: "horse",
        y: 179,
      },
      {
        x: "skateboard",
        y: 297,
      },
      {
        x: "others",
        y: 24,
      },
    ],
  },
  {
    id: "us",
    data: [
      {
        x: "plane",
        y: 20,
      },
      {
        x: "helicopter",
        y: 137,
      },
      {
        x: "boat",
        y: 210,
      },
      {
        x: "train",
        y: 147,
      },
      {
        x: "subway",
        y: 278,
      },
      {
        x: "bus",
        y: 61,
      },
      {
        x: "car",
        y: 194,
      },
      {
        x: "moto",
        y: 267,
      },
      {
        x: "bicycle",
        y: 249,
      },
      {
        x: "horse",
        y: 96,
      },
      {
        x: "skateboard",
        y: 74,
      },
      {
        x: "others",
        y: 35,
      },
    ],
  },
  {
    id: "germany",
    data: [
      {
        x: "plane",
        y: 38,
      },
      {
        x: "helicopter",
        y: 206,
      },
      {
        x: "boat",
        y: 8,
      },
      {
        x: "train",
        y: 222,
      },
      {
        x: "subway",
        y: 174,
      },
      {
        x: "bus",
        y: 8,
      },
      {
        x: "car",
        y: 194,
      },
      {
        x: "moto",
        y: 123,
      },
      {
        x: "bicycle",
        y: 130,
      },
      {
        x: "horse",
        y: 67,
      },
      {
        x: "skateboard",
        y: 221,
      },
      {
        x: "others",
        y: 293,
      },
    ],
  },
  {
    id: "norway",
    data: [
      {
        x: "plane",
        y: 63,
      },
      {
        x: "helicopter",
        y: 153,
      },
      {
        x: "boat",
        y: 217,
      },
      {
        x: "train",
        y: 269,
      },
      {
        x: "subway",
        y: 7,
      },
      {
        x: "bus",
        y: 240,
      },
      {
        x: "car",
        y: 120,
      },
      {
        x: "moto",
        y: 78,
      },
      {
        x: "bicycle",
        y: 166,
      },
      {
        x: "horse",
        y: 9,
      },
      {
        x: "skateboard",
        y: 158,
      },
      {
        x: "others",
        y: 292,
      },
    ],
  },
];
export default function Line({ isDashboard = false }) {
  const theme = useTheme();
  return (
    <Box sx={{ height: isDashboard ? "280px" : "75vh" }}>
      <ResponsiveLine
        data={dataSite}
        margin={{ top: 50, right: 110, bottom: 50, left: 60 }}
        yScale={{
          type: "linear",
          min: "auto",
          max: "auto",
          stacked: true,
          reverse: false,
        }}
        axisBottom={{
          legend: isDashboard ? null : "transportation",
          legendOffset: 36,
        }}
        axisLeft={{ legend: isDashboard ? null : "count", legendOffset: -40 }}
        colors={{ scheme: "category10" }}
        lineWidth={5}
        pointSize={10}
        pointColor={{ theme: "background" }}
        pointBorderWidth={2}
        pointBorderColor={{ from: "seriesColor" }}
        pointLabelYOffset={-12}
        enableTouchCrosshair={true}
        useMesh={true}
        legends={[
          {
            anchor: "bottom-right",
            direction: "column",
            translateX: 100,
            itemWidth: 80,
            itemHeight: 22,
            symbolShape: "circle",
          },
        ]}
        curve="catmullRom"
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
              strokeWidth: 0,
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
}
