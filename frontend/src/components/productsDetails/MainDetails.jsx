import { Box, Typography } from "@mui/material";
import ProductButton from "../productsVariety/ProductButton";

export default function MainDetails() {
  return (
    <Box marginTop={"20px"}>
      <Typography
        sx={{ color: "#242424", fontWeight: "600", fontSize: "26px" }}
      >
        Description
      </Typography>
      <Box
        component="hr"
        style={{
          border: "none",
          height: ".5px",
          backgroundColor: "#9999998a",
          marginBottom: "20px",
          marginTop: "20px",
        }}
      />
      <Typography sx={{ color: "#999", fontSize: "14px" }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam fringilla
        augue nec est tristique auctor. Donec non est at libero vulputate
        rutrum. Morbi ornare lectus quis justo gravida semper. Nulla tellus mi,
        vulputate adipiscing cursus eu, suscipit id nulla. Donec a neque libero.
        Pellentesque aliquet, sem eget laoreet ultrices, ipsum metus feugiat
        sem, quis fermentum turpis eros eget velit. Donec ac tempus ante. Fusce
        ultricies massa massa. Fusce aliquam, purus eget sagittis vulputate,
        sapien libero hendrerit est, sed commodo augue nisi non neque. Lorem
        ipsum dolor sit amet, consectetur adipiscing elit. Sed tempor, lorem et
        placerat vestibulum, metus nisi posuere nisl, in accumsan elit odio quis
        mi.
      </Typography>
    </Box>
  );
}
