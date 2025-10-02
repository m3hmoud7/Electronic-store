import { Box, Link, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";

export default function RightFooter() {
  const links = [
    {
      path: "/myaccount",
      src: "My account",
    },
    {
      path: "/wishlist",
      src: "Wishlist",
    },
    {
      path: "/frequentlyquestions",
      src: "Frequently Questions",
    },
    {
      path: "/privacypolicy",
      src: "Privacy Policy",
    },
    {
      path: "/checkout",
      src: "Check Out",
    },
    {
      path: "/contact",
      src: "Help",
    },

  ];
  return (
    <Box  maxWidth="300px" sx={{display:"flex"  , flexDirection:"column" , alignItems:"flex-start", justifyContent:"space-between"}}>
      <Typography
        sx={{
          marginBottom: "26px",
          color: "#fff",
          fontSize: "18px",
          textTransform: "uppercase",
          fontWeight: "600",
        }}
      >
        my acoount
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
