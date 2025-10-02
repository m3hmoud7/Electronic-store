import { Box, Link, Rating, Typography } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import ButtonCounter from "./ButtonCounter";
import { NavLink } from "react-router-dom";
import { TiSocialFacebook } from "react-icons/ti";
import { BsInstagram } from "react-icons/bs";
import { RiLinkedinFill, RiTwitterXLine } from "react-icons/ri";
import { MdOutlineRssFeed } from "react-icons/md";

export default function SideDetials() {
  const socialIcons = [
    { icon: <TiSocialFacebook size={18} />, path: "https://www.facebook.com" },
    { icon: <RiTwitterXLine size={16} />, path: "https://www.x.com" },
    { icon: <BsInstagram size={16} />, path: "https://www.instagram.com" },
    { icon: <RiLinkedinFill size={18} />, path: "https://www.linkedin.com" },
    { icon: <MdOutlineRssFeed size={16} />, path: "https://www.rss.com" },
  ];
  return (
    <Box>
      <Box>
        <Typography
          sx={{
            marginBottom: "20px",
            fontWeight: "600",
            color: "#242424",
            fontSize: "32px",
          }}
        >
          Ornare sed consequat nisl eget mi porttitor
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Rating
            name="half-rating"
            defaultValue={4}
            precision={0.5}
            readOnly
          />
          <Typography sx={{ color: "#999", fontSize: "14px" }}>
            (1 Customer Review)
          </Typography>
        </Box>
      </Box>
      <Box
        component="hr"
        style={{
          border: "none",
          height: ".5px",
          backgroundColor: "#9999998a",
          marginBottom: "20px",
          marginTop: "20px",
        }}
      />
      <Box>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 5 }}>
          <Typography
            sx={{ fontSize: "18px", color: "#242424", fontWeight: "600" }}
          >
            $75.00 – $85.00
          </Typography>
          <Typography sx={{ fontSize: "14px", color: "#999" }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce
            posuere metus vitae arcu imperdiet, id aliquet ante scelerisque. Sed
            sit amet sem vitae urna fringilla tempus.
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <CheckIcon
              sx={{
                marginRight: "5px",
                color: "#fff",
                width: "15px",
                height: "15px",
                borderRadius: "50%",
                backgroundColor: "#81ca33",
              }}
            />
            <Typography
              sx={{ fontSize: "14px", fontWeight: "bold", color: "#999" }}
            >
              200 in stock
            </Typography>
          </Box>
        </Box>
      </Box>
      <ButtonCounter />
      <Box
        component="hr"
        style={{
          border: "none",
          height: ".5px",
          backgroundColor: "#9999998a",
          marginBottom: "20px",
          marginTop: "20px",
        }}
      />
      <Box display={"flex" }  gap={1}>
        <Typography sx={{ color:"#242424",  fontWeight:"600"  , fontSize:"14px"}}>Share This Product :</Typography>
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
                color: "#999",
                textDecoration: "none",
                "&:hover": { color: "#0163d2" },
              }}
            >
              {ele.icon}
            </Link>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
