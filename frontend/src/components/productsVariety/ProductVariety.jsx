import { Container } from "@mui/material";
import ProductButton from "./ProductButton";
import MainCarousel from './MainCarousel';


export default function ProductVariety() {
  return (
    <Container>
        <ProductButton/>
        <hr style={{marginTop: "19px", marginBottom: "20px"}}/>
        <MainCarousel />

    </Container>
  )
}
