import { Box, Stack } from "@mui/material";
import CancelIcon from "@mui/icons-material/Cancel";
import IconButton from "@mui/material/IconButton";
import { useState } from "react";

export default function TopHeader() {
  const [showBanner, SetShowBanner] = useState(true);

  const handleClick = () => SetShowBanner(false);

  return (
    <Stack>
      {showBanner && (
        <Box>
          <Box sx={{ position: "relative" }}>
            <img
              width={"100%"}
              src="./public/images/header-banner.webp"
              alt="Sale Photo "
            />
          </Box>
          <IconButton
            onClick={handleClick}
            sx={{
              position: "absolute",
              top: 0,
              right: 0,
              color: "#fff",
              marginRight: 1,
            }}
            aria-label="delete"
          >
            <CancelIcon />
          </IconButton>
        </Box>
      )}

      <Box></Box>
    </Stack>
  );
}
