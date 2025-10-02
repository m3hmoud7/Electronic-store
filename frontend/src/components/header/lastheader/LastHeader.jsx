import DropMenu from "./DropMenu";
import { Box, Container, Link, Stack } from "@mui/material";
import { NavLink } from "react-router-dom";

export default function LastHeader() {
  return (
    <Container>
      <Stack
        direction={"row"}
        sx={{
          gap: 4,
          alignItems: "center",
          justifyContent: "center",
        }}
      >

          <DropMenu />
   
        <Box
          sx={{
            display: "flex",
            gap: 2,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Link sx={{ textDecoration: "none" }} component={NavLink} to="/home">
            Home
          </Link>
          <Link sx={{ textDecoration: "none" }} component={NavLink} to="/shop">
            Shop
          </Link>
          <Link sx={{ textDecoration: "none" }} component={NavLink} to="/blog">
            Blog
          </Link>
          <Link
            sx={{ textDecoration: "none" }}
            component={NavLink}
            to="/contact"
          >
            Contact
          </Link>
          <Link sx={{ textDecoration: "none" }} component={NavLink} to="/about">
            About
          </Link>
        </Box>
      </Stack>
    </Container>
  );
}
