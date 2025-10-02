import { Box, Button, TextField, Typography } from "@mui/material";
import React from "react";

export default function CenterFooter() {
  return (
    <Box
      marginTop="30px"
      display={"flex"}
      justifyContent={"space-between"}
      alignItems={"center"}
      gap={1}
    >
      <Box sx={{ Width: "300px", Height: "60px"} }  >
        <Typography
          sx={{
           
            color: "#fff",
            fontSize: "24px",
            textTransform: "uppercase",
          }}
        >
          Newsletter Sign Up
        </Typography>
        <Typography
          sx={{
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
            marginBottom: "10px",
            color: "#999",
            fontSize: "14px",
            textTransform: "uppercase",
            width:"100%"
            
          }}
        >
          (Get{" "}
          <Box component="span" sx={{ fontSize: "14px" ,mx:"5px", color: "#f26522", fontWeight: "700" }}>
            30% OFF
          </Box>{" "}
          coupon today subscibers)
        </Typography>
      </Box>

      <Box sx={{ Width: "300px", Height: "60px" , padding:"3px"}}>
        <Typography
          sx={{
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
            marginBottom: "10px",
            color: "#999",
            fontSize: "14px",
            textTransform: "uppercase",
            
          }}
        >
          Join
          <Typography sx={{ mx: "5px", color: "#999", fontWeight: "700" }}>
            2.26.000+
          </Typography>
          subscribers and get a
        </Typography>
        <Typography
          sx={{
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
            marginBottom: "10px",
            color: "#999",
            fontSize: "14px",
            textTransform: "uppercase",
          }}
        >
          new discount coupon on every Monday.
        </Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          borderRadius: "5px",
          overflow: "hidden",
          border: "1px solid #999",
          width: "100%",
          maxWidth: "450px",
          height:"40px",
          justifyContent:"center",
          alignItems:"center"
        }}
      >
        <Box
          component="input"
          type="email"
          placeholder="Enter Your Email ..........."
          sx={{
            flex: 1, 
            border: "none",
            outline: "none",
            padding: "0 10px",
            backgroundColor: "transparent",
            color: "#fff",
          }}
        />
        <Button
          variant="contained"
          color="primary"
          sx={{ width: "30%", borderRadius: 0 }}
        >
          Subscribe
        </Button>
      </Box>
    </Box>
  );
}
