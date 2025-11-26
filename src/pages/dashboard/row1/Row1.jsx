import { Stack, useTheme } from "@mui/material";
import Card from "./Card";
import EmailIcon from "@mui/icons-material/Email";
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import TrafficIcon from "@mui/icons-material/Traffic";
import { data1, data2, data3, data4 } from "./data";
export default function Row1() {
  const theme = useTheme();
  return (
    <Stack
      direction={"row"}
      flexWrap={"wrap"}
      gap={1}
      justifyContent={{ xs: "center", sm: "space-between" }}
    >
      <Card
        icon={
          <EmailIcon
            sx={{ fontSize: "23px", color: theme.palette.primary.main }}
          />
        }
        title={"12,361"}
        subTitle={"Emails Sent"}
        data={data1}
        scheme={"paired"}
        increase={"+14%"}
      />
      <Card
        icon={
          <PointOfSaleIcon
            sx={{ fontSize: "23px", color: theme.palette.primary.main }}
          />
        }
        title={"431,225"}
        subTitle={"Sales Obtained"}
        data={data2}
        scheme={"set1"}
        increase={"+21%"}
      />
      <Card
        icon={
          <PersonAddIcon
            sx={{ fontSize: "23px", color: theme.palette.primary.main }}
          />
        }
        title={"32,441"}
        subTitle={"New Clients"}
        data={data3}
        scheme={"dark2"}
        increase={"+5%"}
      />
      <Card
        icon={
          <TrafficIcon
            sx={{ fontSize: "23px", color: theme.palette.primary.main }}
          />
        }
        title={"1,234,567"}
        subTitle={"Traffic Received"}
        data={data4}
        scheme={"category10"}
        increase={"+43%"}
      />
    </Stack>
  );
}
