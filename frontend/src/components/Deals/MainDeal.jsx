import { Box } from "@mui/material";
import Timer from "./Timer";
import SaleImage from "./SaleImage";
import Price from "./Price";
import SmallImage from "./SmallImage";

export default function MainDeal() {
  return (
    <Box width={"100%"}>
      <Box
        width={"100%"}
        height={"65px"}
        sx={{
          fontSize: "20px",
          padding: "30px 30px 26px",
          color: "#fff",
          bgcolor: "#0163d2",
        }}
        borderRadius={"1px"}
      >
        Deals OF The Week
      </Box>
      <Box sx={{ display: "flex", padding: "30px" }}>
        <Box width={"40%"}>
          <SaleImage />
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "right",
            alignItems: "center",
            gap: 5,
          }}
          width={"60%"}
          padding={"10px"}
        >
          <Price />
          <Timer />
        </Box>
      </Box>
      <SmallImage />
    </Box>
  );
}
