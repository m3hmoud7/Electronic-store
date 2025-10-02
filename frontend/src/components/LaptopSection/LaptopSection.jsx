import { Container, Stack, Box } from "@mui/material";
import LaptopView from "./LaptopView";
import LaptopCarousel from "./LaptopCarousel";
import MainCarousel from "../productsVariety/MainCarousel";
import styles from "./laptopbutton.module.css";



export default function LaptopSection() {
  return (
    <Stack sx={{ backgroundColor: "#f6f6f6", marginTop: "35px" , height:"600px"}}>
      <Container>
        <Box sx={{ width: "100%", display: "flex" }}>
          <LaptopView />
          <Box paddingLeft={"35px"} marginTop={"35px"} width={"80%"}>
            <LaptopCarousel />
            <MainCarousel   customItemClass={styles.laptopCarouselItem}/>
          </Box>
        </Box>
      </Container>
    </Stack>
  );
}
