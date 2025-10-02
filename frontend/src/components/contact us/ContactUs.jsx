import { Container, Stack ,Box } from "@mui/material";
import SideContent from "./SideContent";
import MainContent from "./MainContent";

export default function ContactUs() {
  return (
    <Stack>
      <Container sx={{ marginTop: "100px", display: "flex" }}>
        <SideContent />
        <MainContent />
      </Container>
      <Box
        component="hr"
        style={{
          border: "none",
          height: ".5px",
          backgroundColor: "#9999998a",
          width: "100%",
          marginBottom: "50px",
          marginTop: "100px",
        }}
      />
    </Stack>
  );
}
