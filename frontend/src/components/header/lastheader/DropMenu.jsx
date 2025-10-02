import React, { useState } from "react";
import {
  
  Container,
  Button,
  Typography,
  Menu,
  MenuItem,
  ListItemText,
  ListItemIcon,
} from "@mui/material";
import WindowIcon from "@mui/icons-material/Window";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LaptopChromebookOutlinedIcon from "@mui/icons-material/LaptopChromebookOutlined";
import TabletMacIcon from "@mui/icons-material/TabletMac";
import ElectricBoltIcon from "@mui/icons-material/ElectricBolt";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

export default function DropMenu() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [submenuAnchor, setSubmenuAnchor] = useState(null);
  const [submenu, setSubmenu] = useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
    setSubmenuAnchor(null);
    setSubmenu(null);
  };

  const categories = [
    { key: "computers", title: "Computers & Laptops", icon: <LaptopChromebookOutlinedIcon fontSize="small" /> },
    { key: "mobiles", title: "Mobiles & Tablets", icon: <TabletMacIcon fontSize="small" /> },
    { key: "tv", title: "TV & Audio", icon: <ElectricBoltIcon fontSize="small" /> },
  ];

  return (
    <Container sx={{ mt: 5 }}>
      <Button
        onClick={handleClick}
        sx={{
          width: { xs: "100%", sm: 290 },
          backgroundColor: "primary.main",
          height: "70px",
          "&:hover": { backgroundColor: "primary.dark" },
        }}
        endIcon={<KeyboardArrowDownIcon sx={{ color: "#fff" }} />}
      >
        <WindowIcon sx={{ color: "#fff" }} />
        <Typography sx={{ mx: 1, textTransform: "capitalize", color: "#fff" }}>
          Browse Categories
        </Typography>
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        sx={{
          ".MuiPaper-root": { width: 290 },
        }}
      >
        {categories.map((cat) => (
          <MenuItem
            key={cat.key}
            onMouseEnter={(e) => {
              setSubmenu(cat.key);
              setSubmenuAnchor(e.currentTarget);
            }}
            onMouseLeave={() => {
            }}
          >
            <ListItemIcon>{cat.icon}</ListItemIcon>
            <ListItemText>{cat.title}</ListItemText>
            <ChevronRightIcon fontSize="small" />
          </MenuItem>
        ))}
      </Menu>

      <Menu
        anchorEl={submenuAnchor}
        open={Boolean(submenuAnchor)}
        onClose={() => setSubmenuAnchor(null)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
      >
        {submenu === "computers" && (
          <>
            <MenuItem disabled divider>Desktops</MenuItem>
            <MenuItem>Aluminum Nonstick</MenuItem>
            <MenuItem>Calphalon</MenuItem>
            <MenuItem>Hard-Anodized</MenuItem>

            <MenuItem disabled divider>Laptops</MenuItem>
            <MenuItem>Apple Laptops</MenuItem>
            <MenuItem>Chromebooks</MenuItem>
            <MenuItem>EXcaliberPC</MenuItem>
          </>
        )}

        {submenu === "mobiles" && (
          <>
            <MenuItem disabled divider>Mobiles</MenuItem>
            <MenuItem>iPhone</MenuItem>
            <MenuItem>Unlocked Phones</MenuItem>
            <MenuItem>Prepaid Phones</MenuItem>

            <MenuItem disabled divider>Tablets</MenuItem>
            <MenuItem>iPad</MenuItem>
            <MenuItem>Kids Tablets</MenuItem>
          </>
        )}

        {submenu === "tv" && (
          <>
            <MenuItem disabled divider>TV</MenuItem>
            <MenuItem>Smart TV</MenuItem>
            <MenuItem>LED TV</MenuItem>
            <MenuItem>4K Ultra HD</MenuItem>
          </>
        )}
      </Menu>
    </Container>
  );
}
