import { ResponsiveChoropleth } from "@nivo/geo";
import { allGeog } from "./world_countries";
import { Box, useTheme } from "@mui/material";
const dataSite = [
  {
    id: "AFG",
    value: 19357,
  },
  {
    id: "AGO",
    value: 118206,
  },
  {
    id: "ALB",
    value: 829754,
  },
  {
    id: "ARE",
    value: 862121,
  },
  {
    id: "ARG",
    value: 678624,
  },
  {
    id: "ARM",
    value: 64504,
  },
  {
    id: "ATA",
    value: 650310,
  },
  {
    id: "ATF",
    value: 413847,
  },
  {
    id: "AUT",
    value: 677620,
  },
  {
    id: "AZE",
    value: 304709,
  },
  {
    id: "BDI",
    value: 484761,
  },
  {
    id: "BEL",
    value: 642203,
  },
  {
    id: "BEN",
    value: 8989,
  },
  {
    id: "BFA",
    value: 916400,
  },
  {
    id: "BGD",
    value: 239817,
  },
  {
    id: "BGR",
    value: 908770,
  },
  {
    id: "BHS",
    value: 268934,
  },
  {
    id: "BIH",
    value: 477336,
  },
  {
    id: "BLR",
    value: 72114,
  },
  {
    id: "BLZ",
    value: 331628,
  },
  {
    id: "BOL",
    value: 818126,
  },
  {
    id: "BRN",
    value: 326477,
  },
  {
    id: "BTN",
    value: 670252,
  },
  {
    id: "BWA",
    value: 326399,
  },
  {
    id: "CAF",
    value: 410898,
  },
  {
    id: "CAN",
    value: 656752,
  },
  {
    id: "CHE",
    value: 349602,
  },
  {
    id: "CHL",
    value: 946386,
  },
  {
    id: "CHN",
    value: 158500,
  },
  {
    id: "CIV",
    value: 234196,
  },
  {
    id: "CMR",
    value: 142423,
  },
  {
    id: "COG",
    value: 779096,
  },
  {
    id: "COL",
    value: 608201,
  },
  {
    id: "CRI",
    value: 652113,
  },
  {
    id: "CUB",
    value: 358356,
  },
  {
    id: "-99",
    value: 219745,
  },
  {
    id: "CYP",
    value: 485721,
  },
  {
    id: "CZE",
    value: 295285,
  },
  {
    id: "DEU",
    value: 928956,
  },
  {
    id: "DJI",
    value: 729407,
  },
  {
    id: "DNK",
    value: 511857,
  },
  {
    id: "DOM",
    value: 141013,
  },
  {
    id: "DZA",
    value: 168245,
  },
  {
    id: "ECU",
    value: 754504,
  },
  {
    id: "EGY",
    value: 186690,
  },
  {
    id: "ERI",
    value: 470578,
  },
  {
    id: "ESP",
    value: 304233,
  },
  {
    id: "EST",
    value: 111463,
  },
  {
    id: "ETH",
    value: 276549,
  },
  {
    id: "FIN",
    value: 132884,
  },
  {
    id: "FJI",
    value: 305475,
  },
  {
    id: "FLK",
    value: 360203,
  },
  {
    id: "FRA",
    value: 825599,
  },
  {
    id: "GAB",
    value: 979229,
  },
  {
    id: "GBR",
    value: 240204,
  },
  {
    id: "GEO",
    value: 887355,
  },
  {
    id: "GHA",
    value: 808652,
  },
  {
    id: "GIN",
    value: 386945,
  },
  {
    id: "GMB",
    value: 643953,
  },
  {
    id: "GNB",
    value: 381192,
  },
  {
    id: "GNQ",
    value: 420475,
  },
  {
    id: "GRC",
    value: 649994,
  },
  {
    id: "GTM",
    value: 479430,
  },
  {
    id: "GUY",
    value: 357115,
  },
  {
    id: "HND",
    value: 636000,
  },
  {
    id: "HRV",
    value: 827835,
  },
  {
    id: "HTI",
    value: 278767,
  },
  {
    id: "HUN",
    value: 514890,
  },
  {
    id: "IDN",
    value: 877293,
  },
  {
    id: "IND",
    value: 876243,
  },
  {
    id: "IRL",
    value: 262603,
  },
  {
    id: "IRN",
    value: 514748,
  },
  {
    id: "IRQ",
    value: 655882,
  },
  {
    id: "ISL",
    value: 128776,
  },
  {
    id: "ISR",
    value: 285299,
  },
  {
    id: "ITA",
    value: 641454,
  },
  {
    id: "JAM",
    value: 573164,
  },
  {
    id: "JOR",
    value: 12732,
  },
  {
    id: "JPN",
    value: 459034,
  },
  {
    id: "KAZ",
    value: 426772,
  },
  {
    id: "KEN",
    value: 641795,
  },
  {
    id: "KGZ",
    value: 898469,
  },
  {
    id: "KHM",
    value: 827041,
  },
  {
    id: "OSA",
    value: 273714,
  },
  {
    id: "KWT",
    value: 570368,
  },
  {
    id: "LAO",
    value: 646434,
  },
  {
    id: "LBN",
    value: 355296,
  },
  {
    id: "LBR",
    value: 927384,
  },
  {
    id: "LBY",
    value: 659443,
  },
  {
    id: "LKA",
    value: 775271,
  },
  {
    id: "LSO",
    value: 102648,
  },
  {
    id: "LTU",
    value: 788143,
  },
  {
    id: "LUX",
    value: 993426,
  },
  {
    id: "LVA",
    value: 734771,
  },
  {
    id: "MAR",
    value: 78380,
  },
  {
    id: "MDA",
    value: 654143,
  },
  {
    id: "MDG",
    value: 887254,
  },
  {
    id: "MEX",
    value: 457446,
  },
  {
    id: "MKD",
    value: 874776,
  },
  {
    id: "MLI",
    value: 783202,
  },
  {
    id: "MMR",
    value: 151460,
  },
  {
    id: "MNE",
    value: 825982,
  },
  {
    id: "MNG",
    value: 782620,
  },
  {
    id: "MOZ",
    value: 759807,
  },
  {
    id: "MRT",
    value: 645544,
  },
  {
    id: "MWI",
    value: 16331,
  },
  {
    id: "MYS",
    value: 839077,
  },
  {
    id: "NAM",
    value: 405343,
  },
  {
    id: "NCL",
    value: 626748,
  },
  {
    id: "NER",
    value: 81424,
  },
  {
    id: "NGA",
    value: 359299,
  },
  {
    id: "NIC",
    value: 95861,
  },
  {
    id: "NLD",
    value: 444539,
  },
  {
    id: "NOR",
    value: 942412,
  },
  {
    id: "NPL",
    value: 974313,
  },
  {
    id: "NZL",
    value: 856814,
  },
  {
    id: "OMN",
    value: 600766,
  },
  {
    id: "PAK",
    value: 979697,
  },
  {
    id: "PAN",
    value: 624588,
  },
  {
    id: "PER",
    value: 330635,
  },
  {
    id: "PHL",
    value: 90373,
  },
  {
    id: "PNG",
    value: 951302,
  },
  {
    id: "POL",
    value: 114645,
  },
  {
    id: "PRI",
    value: 986251,
  },
  {
    id: "PRT",
    value: 725342,
  },
  {
    id: "PRY",
    value: 719768,
  },
  {
    id: "QAT",
    value: 89824,
  },
  {
    id: "ROU",
    value: 574345,
  },
  {
    id: "RUS",
    value: 225395,
  },
  {
    id: "RWA",
    value: 569630,
  },
  {
    id: "ESH",
    value: 544570,
  },
  {
    id: "SAU",
    value: 113636,
  },
  {
    id: "SDN",
    value: 249717,
  },
  {
    id: "SDS",
    value: 263488,
  },
  {
    id: "SEN",
    value: 25032,
  },
  {
    id: "SLB",
    value: 790010,
  },
  {
    id: "SLE",
    value: 805237,
  },
  {
    id: "SLV",
    value: 103098,
  },
  {
    id: "ABV",
    value: 451087,
  },
  {
    id: "SOM",
    value: 47937,
  },
  {
    id: "SRB",
    value: 141933,
  },
  {
    id: "SUR",
    value: 571697,
  },
  {
    id: "SVK",
    value: 167252,
  },
  {
    id: "SVN",
    value: 911080,
  },
  {
    id: "SWZ",
    value: 158750,
  },
  {
    id: "SYR",
    value: 685703,
  },
  {
    id: "TCD",
    value: 371731,
  },
  {
    id: "TGO",
    value: 603110,
  },
  {
    id: "THA",
    value: 234461,
  },
  {
    id: "TJK",
    value: 419607,
  },
  {
    id: "TKM",
    value: 627131,
  },
  {
    id: "TLS",
    value: 510544,
  },
  {
    id: "TTO",
    value: 430217,
  },
  {
    id: "TUN",
    value: 857985,
  },
  {
    id: "TUR",
    value: 72408,
  },
  {
    id: "TWN",
    value: 870176,
  },
  {
    id: "TZA",
    value: 998261,
  },
  {
    id: "UGA",
    value: 130586,
  },
  {
    id: "UKR",
    value: 27120,
  },
  {
    id: "URY",
    value: 75620,
  },
  {
    id: "USA",
    value: 678036,
  },
  {
    id: "UZB",
    value: 383357,
  },
  {
    id: "VEN",
    value: 243840,
  },
  {
    id: "VNM",
    value: 108619,
  },
  {
    id: "VUT",
    value: 314147,
  },
  {
    id: "PSE",
    value: 35204,
  },
  {
    id: "YEM",
    value: 722705,
  },
  {
    id: "ZAF",
    value: 228001,
  },
  {
    id: "ZMB",
    value: 718420,
  },
  {
    id: "ZWE",
    value: 986677,
  },
  {
    id: "KOR",
    value: 691634,
  },
];

export default function Geog({ isDashBoard = false }) {
  const theme = useTheme();
  return (
    <Box
      sx={{
        height: isDashBoard ? "380px" : "75vh",
        padding: "10px",
        border: isDashBoard ? null : `1px solid ${theme.palette.text.primary}`,
        borderRadius: "8px",
      }}
    >
      <ResponsiveChoropleth
        projectionScale={isDashBoard ? 70 : 150}
        data={dataSite}
        features={allGeog.features}
        margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
        colors="reds"
        domain={[0, 1000000]}
        unknownColor="#666666"
        label="properties.name"
        valueFormat=".2s"
        enableGraticule={false}
        graticuleLineColor="#dddddd"
        borderWidth={1}
        borderColor="#152538"
        legends={
          isDashBoard
            ? []
            : [
                {
                  anchor: "bottom-left",
                  direction: "column",
                  justify: true,
                  translateX: 20,
                  translateY: -20,
                  itemsSpacing: 0,
                  itemWidth: 94,
                  itemHeight: 18,
                  itemDirection: "left-to-right",
                  itemTextColor: theme.palette.text.primary,
                  itemOpacity: 0.85,
                  symbolSize: 18,
                },
              ]
        }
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
