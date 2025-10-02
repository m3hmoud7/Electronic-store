import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function SideDeal() {
  const titles = [
    { title: "New Arrival" },
    { title: "Work Desk 2025" },
    { title: "Microsoft Surface"  , TitleTwo: "Studio"  },
    { title: "From:" , TitleTwo: "689.99$" },
  ];
  return (
    <Box
      width={"100%"}
      sx={{
        display: "flex",
        gap: 5,
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Box>
        {titles.map((title, index) => (
          <Typography
            key={index}
            variant="h5"
            sx={{
              color: "#000",
              textTransform: "uppercase",
 
              marginBottom: "10px",
              fontSize: "20px",
              fontWeight :  (title.title === "Microsoft Surface"  || title.TitleTwo === "689.99$")? "bold" : "normal"  ,
            }}
          >
            {title.title} {title.TitleTwo }
          </Typography>
        ))}
        <Button
          variant="outlined"
          sx={{
            color: "#fff",
            backgroundColor: "#0163d2",
            borderColor: "#ddd",
            cursor: "pointer",
            "&:hover": {
              backgroundColor: "black",
              color: "#fff",
            },
          }}
        >
          Shop Now
        </Button>
      </Box>
      <Box>
        <Button
          variant="outlined"
          sx={{
            color: "#0163d2",
            backgroundColor: "transparent",
            borderColor: "#ddd",
            cursor: "pointer",
            "&:hover": {
              backgroundColor: "black",
              color: "#fff",
            },
          }}
        >
          View Collection
        </Button>
      </Box>

      <Link to="/shop">
        <Box
          component="img"
          width="100%"
          src="./images/tv.png"
          alt="laptop"
          sx={{
            objectFit: "contain",
            cursor: "pointer",
            transition: "transform 0.3s ease",
            "&:hover": {
              transform: "scale(1.05)",
            },
          }}
        />
      </Link>
    </Box>
  );
}
