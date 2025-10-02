import { Stack, Box, Typography } from "@mui/material";
import React from "react";
import { Container } from "@mui/material";
import ProductDetailsSwiper from "./ProductDetailsSwiper";
import SideDetials from "./SideDetials";
import MainDetails from "./MainDetails";
import RelatedCarousel from "./RelatedCarousel";

export default function ProductsDetails() {
  return (
    <Stack marginTop={"90px"}>
      <Container>
        <Box sx={{ width: "100%", display: "flex", gap: 4 }}>
          <ProductDetailsSwiper />
          <SideDetials />
        </Box>
        <MainDetails />
        <Box marginTop={"20px"}>
          <Typography
            sx={{ color: "#242424", fontSize: "24px", fontWeight: "600" }}
          >
            Related Products
          </Typography>
          <Box
            component="hr"
            style={{
              border: "none",
              height: ".5px",
              backgroundColor: "#9999998a",
              marginBottom: "40px",
              marginTop: "20px",
            }}
          />
          <RelatedCarousel />
        </Box>
      </Container>
      <Box
        component="hr"
        style={{
          border: "none",
          height: ".5px",
          backgroundColor: "#9999998a",
          marginBottom: "20px",
          marginTop: "40px",
        }}
      />
    </Stack>
  );
}
