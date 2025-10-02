import { Box, Container, Stack } from "@mui/material";
import React from "react";
import AdsBanner from "../components/adsbanner/AdsBanner";
import LeftFooter from "../components/footer/LeftFooter";
import MiddleFooter from "../components/footer/MiddleFooter";
import RightFooter from "../components/footer/RightFooter";
import CenterFooter from "../components/footer/CenterFooter";
import BottomFooter from "../components/footer/BottomFooter";

export default function Footer() {
  return (
    <>
      <AdsBanner />
      <Stack padding="30px 0px" sx={{ backgroundColor: "#383838" }}>
        <Container sx={{marginTop:"30px"}}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <LeftFooter />
            <MiddleFooter />
            <RightFooter />
          </Box>
        </Container>
        <Box
          component="hr"
          style={{
            marginTop: "35px",
            border: "none",
            height: ".5px",
            backgroundColor: "#999",
            marginBottom: "35px",
          }}
        />
        <Container>
          {" "}
          <CenterFooter />
        </Container>
        <Box
          component="hr"
          style={{
            marginTop: "35px",
            border: "none",
            height: ".5px",
            backgroundColor: "#999",
            marginBottom: "35px",
          }}
        />
        <Container>
          {" "}
          <BottomFooter />
        </Container>
      </Stack>
    </>
  );
}
