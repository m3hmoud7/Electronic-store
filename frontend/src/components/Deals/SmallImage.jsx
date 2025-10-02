import { useState } from "react";
import { Box, Stack, Dialog, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export default function SmallImage() {
  const ImgSrc = [
    { src: "./images/list1.png" },
    { src: "./images/list2.png" },
    { src: "./images/list3.png" },
    { src: "./images/list4.png" },
    { src: "./images/list5.png" },
    { src: "./images/list6.png" },
  ];

  const [open, setOpen] = useState(false);
  const [selectedImg, setSelectedImg] = useState("");

  const handleClick = (src) => {
    setSelectedImg(src);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedImg("");
  };

  return (
    <>
      <Stack direction="row" gap={4} marginLeft="30px" width="100%">
        {ImgSrc.map((img, index) => (
          <Box
            key={index}
            width="100px"
            height="100px"
            sx={{
              border: "1px solid #d5d3d3ff",
              padding: "10px",
              cursor: "pointer",
              "&:hover": { border: "1px solid #0163d2" },
            }}
            onClick={() => handleClick(img.src)}
          >
            <Box src={img.src} component="img" width="100%" height="100%" />
          </Box>
        ))}
      </Stack>

      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth={false}
        PaperProps={{
          sx: {
            backgroundColor: "transparent",
            boxShadow: "none",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          },
        }}
      >
        <Box position="relative">
          <IconButton
            onClick={handleClose}
            sx={{
              position: "absolute",
              top: 0,
              right: 0,
              color: "white",
              zIndex: 10,
            }}
          >
            <CloseIcon fontSize="large" />
          </IconButton>

          <Box
            component="img"
            src={selectedImg}
            sx={{
              width: "70vw",   
              height: "60vh", 
              objectFit: "contain",
            }}
          />
        </Box>
      </Dialog>
    </>
  );
}
