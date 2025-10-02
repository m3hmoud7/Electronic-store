import { Box, Link, Rating, Typography } from "@mui/material";
import { Link as Navlink } from "react-router-dom";

export default function RatedProdcuts() {
  const rates = [
    {
      src: " ./images/rate one.png",
      alt: "porttitor",
      title: "Ornare sed consequat nisl eget mi porttitor",
      rating: 5,
      del: "",
      price: "100$",
    },
    {
      src: " ./images/rate two.png",
      alt: "mobile",
      title: "Condimentum posuere consectetur urna",
      rating: 4,
      del: "150$",
      price: "125$",
    },
    {
      src: " ./images/rate three.png",
      alt: "tv",
      title: "Cras neque metus eugiat felis lorem laoreet",
      rating: 5,
      del: "150$",
      price: "125$",
    },
    {
      src: "./images/rate four.png ",
      alt: "headPhone",
      title: "Kaoreet lobortis sagittis laoreet",
      rating: 5,
      del: "150$",
      price: "125$",
    },
    {
      src: " ./images/rate five.png",
      alt: "headPhone",
      title: "Donec eu libero ac dapibus urna feugiat",
      rating: 5,
      del: "",
      price: "125$",
    },
    {
      src: " ./images/rate six.png",
      alt: "camera",
      title: "Nostrum exercitationem itae...",
      rating: 3,
      del: "150$",
      price: "125$",
    },
    {
      src: " ./images/rate seven.png",
      alt: "camera",
      title: "Epicuri per lobortis eleifend ultrices",
      rating: 4,
      del: "",
      price: "125$",
    },
    {
      src: "./images/rate eight.png ",
      alt: "porttitor",
      title: "Officiis debitis varius risus dignissim",
      rating: 5,
      del: "150$",
      price: "125$",
    },
    {
      src: " ./images/rate nine.png",
      alt: "camera",
      title: "Officiis debitis varius risus dignissim",
      rating: 4,
      del: "150$",
      price: "125$",
    },
  ];

  return (
    <Box display={"flex"} flexWrap={"wrap"} gap={2}>
      {rates.map((rate, index) => (
        <Box
          key={index}
          sx={{
            height: "190px",
            width: "370px",
            backgroundColor: "#fff",
            padding: "20px 30px",
            margin: "0 0 30px",
            color: "#23232323",
            display: "flex",
          }}
        >
          <Box marginRight={"10px"}>
            <Box
              width={"146px"}
              height={"144px"}
              component="img"
              src={rate.src}
              alt={rate.alt}
            />
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <Link
              sx={{
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: "600",
                color: "#232323",
                "&:hover": { color: "#0163d2" },
              }}
              component={Navlink}
              to="/shop"
            >
              {rate.title}
            </Link>

            <Rating
              name="half-rating"
              defaultValue={rate.rating}
              precision={0.5}
              readOnly
            />

            <Typography sx={{ fontSize: "13px", color: "#000000d2" }}>
              <Typography
                sx={{ color: "#A4A4A4", fontSize: "13px" }}
                component="del"
              >
                {rate.del}
              </Typography>
              {rate.price}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
