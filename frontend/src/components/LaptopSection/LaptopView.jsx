import { Box, Stack, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function LaptopView() {
  return (
    <Stack
      sx={{ backgroundColor: "#fff" }}
      direction={"column"}
      gap={2}
      width={"20%"}
      padding={"15px"}
      marginTop={"35px"}
    >
      <Box
        width={"100%"}
        sx={{
          display: "flex",
          gap: 5,
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Box>
          <Typography
            variant="h5"
            sx={{
              color: "#616161",
              textTransform: "uppercase",
              fontWeight: 400,
              marginBottom: "10px"
            }}
          >
            electronics
          </Typography>
          <Typography
            variant="h3"
            sx={{
              color: "#000000d2",
              textTransform: "uppercase",
              fontWeight: "700",
              letterSpacing: "1.3px",
            }}
          >
            jhasux laptop
          </Typography>
        </Box>
        <Box>
          <Button
            variant="outlined"
            sx={{
              color: "#0163d2",
              backgroundColor: "transparent",
              borderBlockColor: "#ddd",
              cursor: "pointer",
              "&:hover": {
                backgroundColor: "black",
                color: "#fff",
              },
            }}
          >
            View Collection
          </Button>
        </Box>

        <Link   to="/shop">
          <Box
            component="img"
            width="100%"
            src="/images/laptop-removebg-preview.png"
            alt="laptop"
            sx={{
              cursor: "pointer",
              transition: "transform 0.3s ease",
              "&:hover": {
                transform: "scale(1.05)",
              },
            }}
          />
        </Link>
      </Box>
    </Stack>
  );
}
