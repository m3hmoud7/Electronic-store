import { Box, Typography } from "@mui/material";
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';


export default function SwiperContnet({ person }) {
  return (
    <Box textAlign="center" display={"flex" } flexDirection={"column"}  gap={2}>
      <Typography
        sx={{ color: "#242424", fontSize: "26px", fontWeight: "600", mb: 2 }}
      >
        {person.title}
      </Typography>

      <Box
        sx={{
          height: "145px",
          position: "relative",
          width: "145px",
          mx: "auto",
          mb: 2,
        }}
      >
        <Box
          width={"100%"}
          height={"100%"}
          sx={{ borderRadius: "50%" }}
          component="img"
          src={person.src}
          alt={person.alt}
        />
        <Box
          sx={{
            backgroundColor: "#0163d2",
            position: "absolute",
            padding: "5px",
            bottom: 0,
            left: 8,
            height: "37px",
            width: "37px",
            borderRadius: "50%",
          }}

        >
          {person.srcTwo}
        </Box>
      </Box>

      <Typography sx={{ color: "#999", fontSize: "17.5px", mb: 2 }}>
        {person.desc}
      </Typography>

      <Typography
        sx={{ color: "#0163d2", fontSize: "14px", fontWeight: "700" }}
      >
        {person.mainName}
      </Typography>
      <Typography sx={{ color: "#999", fontSize: "14px" }}>
        {person.mainDesc}
      </Typography>
    </Box>
  );
}
