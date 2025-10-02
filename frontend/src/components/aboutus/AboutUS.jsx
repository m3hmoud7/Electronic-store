import { Container, Stack, Box } from "@mui/material";
import React from "react";
import MainContent from "./MainContent";
import Progress from "./Progress";
import AboutSwiper from "./AboutSwiper";
import ProgressIcons from "./ProgressIcons";
import Leaders from "./Leaders";

export default function AboutUS() {
  return (
    <Stack>
      <Container sx={{ marginTop: "100px" }}>
        <MainContent />
      </Container>
      <Stack
        sx={{ width: "100%", marginTop: "100px", backgroundColor: "#f8f8f8" }}
      >
        <Container sx={{ py: "95px" }}>
          <Progress />
        </Container>
      </Stack>
      <Container>
        <AboutSwiper />
        <Box
          component="hr"
          style={{
            border: "none",
            height: ".5px",
            backgroundColor: "#9999998a",
            marginBottom: "35px",
            marginTop: "20px",
          }}
        />
        <ProgressIcons />
      </Container>
      <Stack
        sx={{ width: "100%", marginTop: "100px", backgroundColor: "#f8f8f8" }}
      >
        <Container sx={{ py: "95px" }}>
          <Leaders />
        </Container>
      </Stack>
      <Box
        component="hr"
        style={{
          border: "none",
          height: ".5px",
          backgroundColor: "#9999998a",
          marginBottom: "35px",
        }}
      />
    </Stack>
  );
}
