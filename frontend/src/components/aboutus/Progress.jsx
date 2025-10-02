import { Box } from "@mui/material";
import React from "react";
import { Typography, Stack } from "@mui/material";
import LinearProgress from "@mui/material/LinearProgress";

export default function Progress() {
  return (
    <Box
     
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap:5
      }}
    >
      <Box width={"100%"}>
        <Typography
          sx={{ color: "#242424", fontSize: "32px" , marginBottom:"10px" , fontWeight: "600" }}
        >
          Functionality meets perfection
        </Typography>
        <Typography sx={{ color: "#999", fontSize: "14px", fontWeight: "500" }}>
          In today’s day and age, one cannot underestimate the importance of
          design, the art of creating striking visuals to move and captivate
          your audience. And as the world becomes more and more digitized with
          each passing second, the importance of graphic design has been
          rocketed to the top.
        </Typography>
      </Box>
      <Box sx={{ width: "100%", color: "grey.500" }}>
        <Stack spacing={4}>
          <Box>
            <Typography sx={{ color: "#232323" }} variant="body1" gutterBottom>
              UI/UX
            </Typography>
            <LinearProgress
              variant="determinate"
              value={70}
              color="secondary"
            />
          </Box>
          <Box>
            <Typography sx={{ color: "#232323" }} variant="body1" gutterBottom>
              Ideas
            </Typography>
            <LinearProgress variant="determinate" value={80} color="success" />
          </Box>
          <Box>
            <Typography sx={{ color: "#232323" }} variant="body1" gutterBottom>
              Design
            </Typography>
            <LinearProgress variant="determinate" value={90} color="inherit" />
          </Box>
        </Stack>
      </Box>
    </Box>
  );
}
