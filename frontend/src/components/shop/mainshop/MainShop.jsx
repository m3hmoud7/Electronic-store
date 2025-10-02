import { Box, Typography, IconButton } from "@mui/material";
import React, { useState } from "react";
import WindowIcon from "@mui/icons-material/Window";
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import ShopCard from "./ShopCard";

export default function MainShop() {
  const [value, setValue] = useState("None");
  const [active, setActive] = useState("window");

  return (
    <Box width={"100%"}>
      <Box position={"relative"} width={"100%"}>
        <Box
          width={"100%"}
          component="img"
          src="./images/shop-banner.png"
          alt="ShopBanner"
        />
        <Typography
          sx={{
            fontSize: "40px",
            fontWeight: 300,
            top: "50%",
            left: "60px",
            textTransform: "uppercase",
            transform: "translate(0, -50%)",
            position: "absolute",
            bottom: 0,
            color: "#242424",
          }}
        >
          Shop
          <br /> Accessories
        </Typography>
      </Box>

      <Box
        marginTop={"25px"}
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box sx={{ display: "flex" }}>
          <IconButton onClick={() => setActive("window")}>
            <WindowIcon
              sx={{
                fontSize: 40,
                color: active === "window" ? "#242424" : "#999",
                transition: "0.3s",
              }}
            />
          </IconButton>

          <IconButton onClick={() => setActive("list")}>
            <FormatListBulletedIcon
              sx={{
                fontSize: 40,
                color: active === "list" ? "#242424" : "#999",
                transition: "0.3s",
              }}
            />
          </IconButton>
        </Box>
        <Box
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
          gap={1}
        >
          <Typography sx={{ color: "#999", fontSize: "14px" }}>
            Sort By :
          </Typography>
          <FormControl sx={{ m: 1, minWidth: 110 }} size="small">
            <Select
              value={value}
              onChange={(e) => setValue(e.target.value)}
              displayEmpty
              inputProps={{ "aria-label": "Without label" }}
              sx={{ color: "#999" }}
            >
              <MenuItem value="None">
                <em>Default sorting</em>
              </MenuItem>
              <MenuItem value={10}>Popularity</MenuItem>
              <MenuItem value={20}>Average Rating</MenuItem>
              <MenuItem value={30}>Newsness</MenuItem>
              <MenuItem value={40}>Price Low to High</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>
      <Box
        component="hr"
        style={{
          border: "none",
          height: ".5px",
          backgroundColor: "#9999998a",
          width: "100%",
          marginBottom: "30px",
          marginTop: "30px",
        }}
      />
      <Box  width={"100%"}>
        <ShopCard />
      </Box>
    </Box>
  );
}
