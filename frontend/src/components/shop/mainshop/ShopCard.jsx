import { Box, Button, Grid, Link, Rating, Typography } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import { useState } from "react";
import Pagination from "@mui/material/Pagination";


export default function ShopCard() {
  const rates = [
    {
      src: "/images/rate one.png",
      alt: "porttitor",
      title: "Ornare sed consequat nisl eget mi porttitor",
      rating: 5,
      del: "150$",
      price: "100$",
    },
    {
      src: "/images/rate two.png",
      alt: "mobile",
      title: "Condimentum posuere consectetur urna",
      rating: 4,
      del: "150$",
      price: "125$",
    },
    {
      src: "/images/rate three.png",
      alt: "tv",
      title: "Cras neque metus eugiat felis lorem laoreet",
      rating: 5,
      del: "150$",
      price: "125$",
    },
    {
      src: "/images/rate one.png",
      alt: "porttitor",
      title: "Ornare sed consequat nisl eget mi porttitor",
      rating: 5,
      del: "",
      price: "100$",
    },
    {
      src: "/images/rate two.png",
      alt: "mobile",
      title: "Condimentum posuere consectetur urna",
      rating: 4,
      del: "150$",
      price: "125$",
    },
    {
      src: "/images/rate three.png",
      alt: "tv",
      title: "Cras neque metus eugiat felis lorem laoreet",
      rating: 5,
      del: "150$",
      price: "125$",
    },
    {
      src: "/images/rate one.png",
      alt: "porttitor",
      title: "Ornare sed consequat nisl eget mi porttitor",
      rating: 5,
      del: "",
      price: "100$",
    },
    {
      src: "/images/rate two.png",
      alt: "mobile",
      title: "Condimentum posuere consectetur urna",
      rating: 4,
      del: "150$",
      price: "125$",
    },
    {
      src: "/images/rate three.png",
      alt: "tv",
      title: "Cras neque metus eugiat felis lorem laoreet",
      rating: 5,
      del: "150$",
      price: "125$",
    },
    {
      src: "/images/rate one.png",
      alt: "porttitor",
      title: "Ornare sed consequat nisl eget mi porttitor",
      rating: 5,
      del: "",
      price: "100$",
    },
    {
      src: "/images/rate two.png",
      alt: "mobile",
      title: "Condimentum posuere consectetur urna",
      rating: 4,
      del: "150$",
      price: "125$",
    },
    {
      src: "/images/rate three.png",
      alt: "tv",
      title: "Cras neque metus eugiat felis lorem laoreet",
      rating: 5,
      del: "150$",
      price: "125$",
    },
    {
      src: "/images/rate three.png",
      alt: "tv",
      title: "Cras neque metus eugiat felis lorem laoreet",
      rating: 5,
      del: "150$",
      price: "125$",
    },
  ];
  const itemsPerPage = 6;
  const [page, setPage] = useState(1);
  const paginatedRates = rates.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <Box>
      <Grid container spacing={2}>
        {paginatedRates.map((ele, index) => (
          <Grid
            key={index}
            item
            xs={12}
            sm={6}
            md={3}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Card sx={{ width: "100%", maxWidth: 275 }}>
              <CardMedia
                component="img"
                // sx={{ objectFit: "contain" }}
                alt={ele.alt}
                height="250px"
                image={ele.src}
                width={"200px"}
              />
              <CardContent width={"100%"}>
                <Typography
                  sx={{ color: "#373333ff", fontSize: "16px" }}
                  gutterBottom
                  component="div"
                >
                  {ele.title}
                </Typography>
                <Rating
                  name="half-rating"
                  defaultValue={ele.rating}
                  precision={0.5}
                  readOnly
                />
                <Typography
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    color: "#242424",
                    fontWeight: "600",
                    fontSize: "14px",
                    minHeight: "22px",
                  }}
                >
                  {ele.del ? (
                    <Typography
                      component="del"
                      sx={{ color: "#A4A4A4", fontSize: "13px" }}
                    >
                      {ele.del}
                    </Typography>
                  ) : (
                    <span>&nbsp;</span>
                  )}
                  {ele.price}
                </Typography>
              </CardContent>
              <CardActions sx={{ display: "flex", gap: 1 }}>
                <Button
                  sx={{
                    flex: 3,
                    backgroundColor: "#f1f1f1",
                    color: "#0163d2",
                    transition: "ease-in-out .3s",
                    "&:hover": {
                      backgroundColor: "#0163d2",
                      color: "#fff",
                    },
                  }}
                >
                  Add To Cart
                </Button>
                <Button
                  sx={{
                    flex: 1,
                    backgroundColor: "#f1f1f1",
                    color: "#0163d2",
                    transition: "ease-in-out .3s",
                    "&:hover": {
                      backgroundColor: "#0163d2",
                      color: "#fff",
                    },
                  }}
                >
                  <FavoriteBorderIcon />
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
        <Pagination
          count={Math.ceil(rates.length / itemsPerPage)}
          page={page}
          onChange={( event , value) => setPage(value)}
          color="primary"
        />
      </Box>
    </Box>
  );
}
