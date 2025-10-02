import  { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import MenuItem from "@mui/material/MenuItem";
import { NavLink } from "react-router-dom";
import Link from "@mui/material/Link";

export default function NavBar() {
  const pages = ["MyAccount", "Privacy Policy", "Frequently Questions"];
  const users = ["Wishlist", "Cart", "Checkout"];

  const [anchorElNav, setAnchorElNav] = useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: "#f5f5f5 " }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="black"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "left",
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: "block", md: "none" } }}
            >
              {pages.map((page) => (
                <Box>
                  <MenuItem sepera key={page} onClick={handleCloseNavMenu}>
                    <Typography sx={{ textAlign: "center" }}>{page}</Typography>
                  </MenuItem>
                </Box>
              ))}
              {users.map((user) => (
                <Box>
                  <MenuItem key={user} onClick={handleCloseNavMenu}>
                    <Typography sx={{ textAlign: "center" }}>{user}</Typography>
                  </MenuItem>
                </Box>
              ))}
            </Menu>
          </Box>

          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "none", md: "flex" },
              justifyContent: "space-between",
            }}
          >
            <Box display={"flex"}>
              {pages.map((page, index) => (
                <Link
                  component={NavLink}
                  to={`/${page.toLowerCase().split(" ").join("")}`}
                  key={page}
                  onClick={handleCloseNavMenu}
                  sx={{
                    fontSize: "14px",
                    cursor: "pointer",
                    px: 3,
                    py: 0.5,
                    my: 2,
                    color: "#666",
                    display: "block",
                    borderRight:
                      index < pages.length - 1 ? "1px solid gray" : "none",
                    borderRadius: 0,
                    textDecoration: "none",
                    lineHeight: "14px",
                    "&:hover": {
                      backgroundColor: "transparent",
                    },
                    "&.active": {
                      color: "#0163d2",
                    },
                  }}
                >
                  {page}
                </Link>
              ))}
            </Box>
            <Box
              display={"flex"}
              justifyContent={"center"}
              alignItems={"center"}
            >
              {users.map((user, index) => (
                <Link
                  to={`/${user.toLowerCase().split(" ").join("")}`}
                  component={NavLink}
                  key={user}
                  onClick={handleCloseNavMenu}
                  sx={{
                    fontSize: "14px",
                    cursor: "pointer",
                    px: 3,
                    py: 0.5,
                    my: 2,
                    color: "#666",
                    display: "block",
                    borderRight:
                      index < users.length - 1 ? "1px solid gray" : "none",
                    borderRadius: 0,
                    textDecoration: "none",
                    lineHeight: "14px",
                    "&:hover": {
                      backgroundColor: "transparent",
                    },
                    "&.active": {
                      color: "#0163d2",
                    },
                  }}
                >
                  {user}
                </Link>
              ))}
            </Box>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
