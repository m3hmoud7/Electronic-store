import { Box, Typography } from "@mui/material";
import React from "react";

export default function BottomFooter() {
  return (
    <Box  sx={{ display:"flex"  , justifyContent:"space-between "  , alignItems: "center"}}>
      <Box>
        <Typography  sx={{color:"#999"  , fontSize:"14px"}} >
            © 2025 Gluson. Made with  by  <Box component="span" sx={{fontWeight:700 , color:"#fff"}}  > Mahmoud Khaled </Box>.
        </Typography>
      </Box>

      <Box>
        <Box  component="img"  src="./images/payment.png"  alt="payment" />
      </Box>
    </Box>
  );
}
