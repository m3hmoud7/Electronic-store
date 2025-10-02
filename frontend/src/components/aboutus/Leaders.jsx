import { Box, Link, Typography } from "@mui/material";
import { TiSocialFacebook } from "react-icons/ti";
import { BsInstagram } from "react-icons/bs";
import { RiLinkedinFill, RiTwitterXLine } from "react-icons/ri";
import { MdOutlineRssFeed } from "react-icons/md";
import { NavLink } from "react-router-dom";

export default function Leaders() {
  const items = [
    {
      src: "./images/item1.png",
      alt: "item1",
      title: "Ms. Veronica",
      desc: "Web Designer",
    },
    {
      src: "./images/item2.png",
      alt: "item2",
      title: "Selena Dizimi",
      desc: "CEO Founder",
    },
    {
      src: "./images/item3.png",
      alt: "item3",
      title: "Missa Santos",
      desc: "Chief Operating Officer",
    },
    {
      src: "./images/item4.png",
      alt: "item4",
      title: "Lisa Antonia",
      desc: "Chief Financial Officer",
    },
  ];

  const socialIcons = [
    { icon: <TiSocialFacebook size={18} />, path: "https://www.facebook.com" },
    { icon: <RiTwitterXLine size={16} />, path: "https://www.x.com" },
    { icon: <BsInstagram size={16} />, path: "https://www.instagram.com" },
    { icon: <RiLinkedinFill size={18} />, path: "https://www.linkedin.com" },
    { icon: <MdOutlineRssFeed size={16} />, path: "https://www.rss.com" },
  ];

  return (
    <Box>
      <Typography  sx={{ fontSize:"32px" , fontWeight:"600" , textAlign:"center" , marginBottom:"50px"}}>Meet Our Leaders</Typography>

      <Box display={"flex"} justifyContent={"center"} gap={5}>
        {items.map((item, index) => (
          <Box
            key={index}
            sx={{
              width: "270px",
              height: "370px",
              backgroundColor: "#fff",
              display: "flex",
              flexDirection: "column",
              gap: 3,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Box>
              <Box
                component="img"
                src={item.src}
                alt={item.alt}
                sx={{ width: "150px", height: "150px", borderRadius: "50%" }}
              />
            </Box>

            <Box>
              <Typography
                sx={{
                  textAlign: "center",
                  color: "#999",
                  fontSize: "14px",
                  fontWeight: "600",
                  marginBottom:"5px"
                }}
              >
                {item.title}
              </Typography>
              <Typography
                sx={{ textAlign: "center", color: "#999", fontSize: "14px" }}
              >
                {item.desc}
              </Typography>
            </Box>

            <Box>
              {socialIcons.map((ele, index) => (
                <Link
                  key={index}
                  component={NavLink}
                  to={ele.path}
                  target="_blank"
                  sx={{
                    p: 0.3,
                    transition: "ease-in-out .3s",
                    textAlign: "center",
                    width: "14px",
                    height: "14px",
                    color: "#242424",
                    textDecoration: "none",
                    "&:hover": { color: "#0163d2" },
                  }}
                >
                  {ele.icon}
                </Link>
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
