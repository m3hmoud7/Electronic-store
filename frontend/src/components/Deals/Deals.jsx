import { Container, Stack, Box } from "@mui/material";
import SideDeal from "./SideDeal";
import DealCarousel from "./DealCarousel";

export default function Deals() {
  return (
    <Stack marginTop={"35px"}>
      <Container>
        <Box sx={{ width: "100%" , display:"flex" , gap: 3} }>
          <Box width={"75%"} sx={{border: "2px Solid #0163d2"}} borderRadius={"5px"}>
            <DealCarousel />
          </Box>
          <Box width={"25%"}  sx={{border: "2px Solid #cac9c9ff"}} padding={"15px"} borderRadius={"5px"}>
            <SideDeal />
          </Box>
        </Box>
      </Container>
    </Stack>
  );
}
