import { Typography, Box } from "@mui/material";
import React from "react";
import HomeIcon from "@mui/icons-material/Home";
import PhoneIcon from "@mui/icons-material/Phone";
import MailOutlineIcon from "@mui/icons-material/MailOutline";

export default function SideContent() {
  const details = [
    {
      icon: <HomeIcon sx={{ color: "#999" }} />,
      title: "Address",
      text: ["123 Main Street, Anytown, CA 12345 – USA"],
    },
    {
      icon: <PhoneIcon sx={{ color: "#999" }} />,
      title: "Phone",
      text: ["Mobile: (08) 123 456 789", "Hotline: 1009 678 456"],
    },
    {
      icon: <MailOutlineIcon sx={{ color: "#999" }} />,
      title: "Email",
      text: ["demo@example.com", "support@example.com"],
    },
  ];
  return (
    <Box sx={{   paddingRight:"10px"}}>
      <Typography
        sx={{ color: "#242424", fontWeight: "600", fontSize: "24px" }}
      >
        Contact Us
      </Typography>

      {details.map((detail, index) => (
        <Box key={index}>
          <Box
            component="hr"
            style={{
              border: "none",
              height: ".5px",
              backgroundColor: "#9999998a",
              width: "100%",
              marginBottom: "30px",
              marginTop: "15px",
            }}
          />
          <Box  sx={{  marginBottom:"10px" ,  display: "flex", gap: 1 }}>
            {detail.icon}
            <Typography
              sx={{ color: "#242424", fontWeight: "600", fontSize: "20px" }}
            >
              {detail.title}
            </Typography>
          </Box>
          <Box>
            {detail.text.map((ele, index) => (
              <Typography
                key={index}
                sx={{ marginBottom:"5px" ,  color: "#999", fontWeight: "500", fontSize: "14px" }}
              >
                {ele}
              </Typography>
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  );
}
