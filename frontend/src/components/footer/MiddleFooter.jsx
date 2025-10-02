import { Box, Link, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";

export default function MiddleFooter() {
  const links = [
    {
      path: "/about",
      src: "About Us",
    },
    {
      path: "/privacypolicy",
      src: "Privacy Policy",
    },
    {
      path: "/frequentlyquestions",
      src: "Frequently Questions",
    },
    {
      path: "/contact",
      src: "Contact",
    },
  ];
  return (
    <Box maxWidth="270px" sx={{display:"flex" , flex:1  , flexDirection:"column" , alignItems:"flex-start", justifyContent:"space-between"}}>
      <Typography
        sx={{
          marginBottom: "26px",
          color: "#fff",
          fontSize: "18px",
          textTransform: "uppercase",
          fontWeight: "600",
        }}
      >
        information
      </Typography>
      <Box sx={{display:"flex"  , flexDirection:"column"  , gap:1}} >
        {links.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            component={NavLink}
            sx={{
              textDecoration: "none",
              fontSize: "14px",
              color: "#999",
              lineHeight: "30px",
              padding: "3px 0px",
            }}
          >
            {link.src}
          </Link>
        ))}
      </Box>
    </Box>
  );
}
