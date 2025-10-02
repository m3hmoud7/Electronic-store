import { Typography, Stack, Container } from "@mui/material";
import RateCarousel from "./RateCarousel";

export default function TopRated() {
  return (
    <Stack
      sx={{
        backgroundColor: "#f6f6f6",
        padding: "35px",
        marginTop: "35px",
        height: "600px",
      }}
    >
      <Container>
        <Typography
          sx={{
            color: "#000000d2",
            textTransform: "uppercase",
            fontWeight: "700",
            letterSpacing: "1.2px",
            fontSize: "20px",
          }}
        >
          TOP RATED PRODUCTS
        </Typography>

        <hr style={{ marginTop: "15px", marginBottom: "40px" }} />

        <RateCarousel />
      </Container>
    </Stack>
  );
}
