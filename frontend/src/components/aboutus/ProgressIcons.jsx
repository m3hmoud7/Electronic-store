import { Box, Typography } from "@mui/material";
import React from "react";

export default function ProgressIcons() {
  const icons = [
    {
      src: "./images/count1.png",
      alt: "count1",
      title: "1989",
      desc: "User Account",
    },
    {
      src: "./images/count2.png",
      alt: "count2",
      title: "589",
      desc: "Finished Projects",
    },
    {
      src: "./images/count3.png",
      alt: "count3",
      title: "356",
      desc: "Happy Clients",
    },
    {
      src: "./images/count4.png",
      alt: "count4",
      title: "989",
      desc: "Sellers Active On Gluson",
    },
  ];
  return (
    <Box  sx={{ display:"flex" , padding:"0px 45px" , justifyContent:"space-between"}}>
      {icons.map((icon, index) => (
        <Box sx={{ display:"flex" , flexDirection:"column",  gap:.5 , justifyContent:"center" , alignItems:"center"}} key={index}>
          <Box width={"50px"  }  height={"50px"} component="img" src={icon.src} alt={icon.alt} />
          <Typography
            sx={{ color: "#242424",  fontSize: "36px" }}
          >
            {icon.title}
          </Typography>
          <Typography sx={{ color: "#999", fontSize: "15px" }}>
            {icon.desc}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
