import { Container, Stack, Box } from "@mui/material";
import SideBar from "./sidebar/SideBar";
import MainShop from "./mainshop/MainShop";

export default function Shop() {
  return (
    <Stack>
      <Container disableGutters   sx={{ marginTop: "90px"  , display:"flex"  , justifyContent:"space-between"   , gap:5}}>
        <Box  flex={1}>
          <SideBar />
        </Box>
        <Box flex={3}>
             <MainShop/>
        </Box>
      </Container>
    </Stack>
  );
}
