import React from "react";
import { Typography, Box } from "@mui/material";

export default function MainContent() {
  const Titles = [
    {
      title: "About Our Gluson Store",
      desc: "Gluson is a leader in global prestige retail, teaching and inspiring clients to play in a world of beauty. Owned by LVMH Moët Hennessy Louis Vuitton, the world’s leading luxury goods group, Sephora has earned its reputation as a beauty trailblazer with its expertise, innovation, and entrepreneurial spirit.",
    },

    {
      title: "ADDRESS:",
      desc: "123 Main Street, Anytown, CA 12345 – USA",
    },
    {
      title: "PHONE:",
      desc: "Mobile: (08) – 123 456 7890",
    },
    {
      title: "EMAIL:",
      desc: "yourmail@domain.com",
    },
  ];
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap:5
      }}
    >
      <Box sx={{ marginBottom:"10px" , display:'flex' , flexDirection:"column",  gap: 2}}>
        {Titles.map((ele, index) => (
          <Box key={index}>
            <Typography
              sx={{ color: ele.title==="About Our Gluson Store" ? "#242424"  : "#999", fontSize: ele.title==="About Our Gluson Store" ? "48px"  : "14px" , marginBottom: "5px" , fontWeight: ele.title==="About Our Gluson Store" ? "750" :"normal"}}
            >
              {ele.title}
            </Typography>
            <Typography
              sx={{ color: ele.title==="About Our Gluson Store" ? "#999" : "#242424"  , fontSize: "14px", fontWeight: "600" }}
            >{ele.desc}</Typography>
          </Box>
        ))}
      </Box>
      <Box>
        <Box
          component="img"
          sx={{ width: "570px", height: "515px" }}
          src="./images/mainphoto.png"
          alt="MainPhoto"
        />
      </Box>
    </Box>
  );
}
