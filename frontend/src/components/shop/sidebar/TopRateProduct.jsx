import { Link, Box, Rating, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";

export default function TopRateProduct() {
  const shopRate = [
    {
      src: " ./images/rate one.png",
      alt: "porttitor",
      title: "Ornare sed consequat nisl eget mi porttitor",
      rating: 5,
      price: "100$",
    },
    {
      src: " ./images/rate two.png",
      alt: "mobile",
      title: "Condimentum posuere consectetur urna",
      rating: 4,
      price: "125$",
    },
    {
      src: " ./images/rate three.png",
      alt: "tv",
      title: "Cras neque metus eugiat felis lorem laoreet",
      rating: 5,
      price: "125$",
    },
    {
      src: "./images/rate four.png ",
      alt: "headPhone",
      title: "Kaoreet lobortis sagittis laoreet",
      rating: 5,
      price: "125$",
    },
  ];
  return (
    <Box width={"100%"}>
      <Typography
        sx={{ color: "#242424", fontSize: "16px", fontWeight: "600" }}
      >
        TOP RATED PRODUCTS
      </Typography>
      <Box
        component="hr"
        style={{
          border: "none",
          height: ".5px",
          backgroundColor: "#9999998a",
          width: "100%",
          marginBottom: "15px",
          marginTop: "15px",
        }}
      />
      {shopRate.map((ele, index) => (
        <Box
          key={index}
          sx={{
            height: "100%",
            width: "100px",
            backgroundColor: "#fff",
            padding: "05px 10px",
            margin: "0 0 30px",
            color: "#23232323",
            display: "flex",
          }}
        >
          <Box marginRight={"10px"}>
            <Box
              width={"95px"}
              height={"94px"}
              component="img"
              src={ele.src}
              alt={ele.alt}
            />
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <Link
              sx={{
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: "600",
                color: "#232323",
                cursor:"pointer", 
                "&:hover": { color: "#0163d2" },
              }}
              component={NavLink}
              to="/productdetails"
            >
              {ele.title}
            </Link>

            <Rating
              name="half-rating"
              defaultValue={ele.rating}
              precision={0.5}
              readOnly
            />

            <Typography sx={{ fontSize: "14px", color: "#000000d2" }}>
              {ele.price}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
