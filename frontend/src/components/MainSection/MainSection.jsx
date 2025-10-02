import { Box, Container, Stack, Typography } from "@mui/material";

import "animate.css";
import MainSwiper from "./MainSwiper";
import SideImage from "./SideImage";
import Icons from "./Icons";

export default function MainSection() {
  return (
    <Container sx={{ marginTop: "20px" }}>
      <Stack direction={"row"} sx={{ gap: 2 }}>
        <Box sx={{ width: "70%", height: "450px" }} position={"relative"}>
          <MainSwiper />
        </Box>
        <Box
          sx={{
            width: "30%",
            height: "450px",
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <SideImage />
        </Box>
      </Stack>

      <Icons />
    </Container>
  );
}
