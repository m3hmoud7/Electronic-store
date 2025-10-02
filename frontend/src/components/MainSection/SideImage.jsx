import { Box, Typography } from "@mui/material";

export default function SideImage() {
  const images = [
    {
      src: "/images/8.webp",
      alt: "Xbox",
      TitleOne: "-40% OFF ",
      TitleTwo: "Xbox One ",
      TitleThree: "Controller",
      TitleFour: "Save Up To 40% Off",
    },
    {
      src: "/images/9.webp",
      alt: "Tablet",
      TitleOne: "New Arrivals 2025",
      TitleTwo: "Microsoft ",
      TitleThree: "Surface Pro",
      TitleFour: " From :   $689.",
    },
  ];
  return images.map((ele, index) => (
    <Box key={index} width={"100%"} height={"50%"} position={"relative"}>
      <Box
        component="img"
        src={ele.src}
        alt={ele.alt}
        width="100%"
        height="100%"
        sx={{
          display: "block",
          transition: "transform 0.3s ease",
          "&:hover": {
            transform: "scale(1.05)",
            cursor: "pointer",
          },
        }}
      />
      <Box
        sx={{
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          zIndex: 1,
          pointerEvents: "none",
          paddingLeft: "15px",
        }}
        position={"absolute"}
      >
        <Typography
          sx={{
           
            width:  ele.alt ==="Xbox"? "80px" :"auto" , 
            height: "auto",
            display: " inline-block",
            fontSize: ele.alt ==="Xbox"? "10px" :"14px",
            background:ele.alt ==="Xbox"? "#ffde25" :"unset" ,
            lineHeight: 1,
            fontWeight: 400,
            padding: ele.alt ==="Xbox"? "7px 11px 6px" :"" ,
            borderRadius: "3px",
          }}
          variant="h6"
        >
          {ele.TitleOne}
        </Typography>
        <Typography variant="h6">{ele.TitleTwo}</Typography>
        <Typography fontWeight={"bold"} variant="h5">
          {ele.TitleThree}
        </Typography>
        <Typography variant="h6">{ele.TitleFour}</Typography>
      </Box>
    </Box>
  ));
}
