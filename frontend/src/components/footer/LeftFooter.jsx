import { Box, Link, Typography } from "@mui/material";
import { TiSocialFacebook } from "react-icons/ti";
import { BsInstagram } from "react-icons/bs";
import { RiLinkedinFill } from "react-icons/ri";
import { RiTwitterXLine } from "react-icons/ri";
import { MdOutlineRssFeed } from "react-icons/md";

import { NavLink } from "react-router-dom";

export default function LeftFooter() {
  const details = [
    {
      maintitle: "Address:",
      desc: "4710-4890 Breckinridge St, UK Burlington, VT 05401",
    },
    {
      maintitle: "Phone:",
      desc: "Call: 1-800-345-6789",
    },
    {
      maintitle: "Email:",
      desc: "demo@example.com",
    },
  ];
  const socialIcons = [
    {
      icon: <TiSocialFacebook size={30} />,
      path: "https://www.facebook.com",
      bg: "#3c5b9b",
    },
    {
      icon: <RiTwitterXLine size={22} />,
      path: "https://www.x.com",
      bg: "#000",
    },
    {
      icon: <BsInstagram size={22} />,
      path: "https://www.instagram.com",
      bg: "rgb(198, 25, 184)",
    },
    {
      icon: <RiLinkedinFill size={22} />,
      path: "https://www.linkedin.com",
      bg: "#0a66c2",
    },
    {
      icon: <MdOutlineRssFeed size={22} />,
      path: "https://www.rss.com",
      bg: "rgb(235, 131, 20)",
    },
  ];
  return (
    <Box maxWidth="500px" >
      <Box component="img" src="./images/logo-theme.png" />
      <Box>
        <Typography my="30px" sx={{ fontSize: "14px", color: "#999" , whiteSpace: "normal"}}>
          We are a team of designers and developers that create high quality

          Bootstrap5, Template, Opencart.
        </Typography>

        {details.map((detail, index) => (
          <Typography
            key={index}
            sx={{
              display: "flex",
              marginBottom: "5px",
              gap: 1,
              fontSize: "14px",
              color: "#999",
              lineHeight: "24px",
            }}
          >
            <Typography
              sx={{ fontWeight: 700, fontSize: "14px", color: "#fff" }}
            >
              {detail.maintitle}
            </Typography>
            {detail.desc}
          </Typography>
        ))}
      </Box>
      <Box marginTop="35px" sx={{ display: "flex", gap: 2 }}>
        {socialIcons.map((icon, index) => (
          <Link
            key={index}
            sx={{
              transition: "ease-in-out .3s",
              textAlign: "center",
              width: "40px",
              backgroundColor: icon.bg,
              color: "#fff",
              borderRadius: "50%",
              height: "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textDecoration: "none",
              "&:hover ": {
                transform: "scale(1.1)",
              },
            }}
            component={NavLink}
            to={icon.path}
            target="_blank"
          >
            {icon.icon}
          </Link>
        ))}
      </Box>
    </Box>
  );
}
