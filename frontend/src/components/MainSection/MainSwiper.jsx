import { Box, Button, Typography } from "@mui/material";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/pagination";
import "./styles.css";
import { useState } from "react";

export default function MainSwiper() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Swiper
      spaceBetween={30}
      pagination={{
        clickable: true,
      }}
      modules={[Pagination, Autoplay]}
      className="mySwiper"
      onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
      speed={800}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
    >
      <SwiperSlide>
        {" "}
        <Box
          component="img"
          width={"100%"}
          height={"100%"}
          src="./public/images/slider-05.webp"
          alt="MainPhoto"
        />
        <Box
          position={"absolute"}
          sx={{
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "center",
            zIndex: 5,
            pointerEvents: "none",
            gap: 2,
          }}
          paddingLeft={"25px"}
          key={activeIndex === 0 ? "slide1-active" : "slide1-inactive"}
        >
          <Typography
            variant="h5"
            color="#0163d2"
            className="animate__animated  animate__fadeIn   animate__infinite"
          >
            Exclusive Offer -20% Off This Week
          </Typography>
          <Typography
            sx={{ "--animate-duration": "2s", "--animate-delay": "0.3s" }}
            variant="h5"
            className="animate__animated  animate__zoomIn  "
          >
            HP - Pavilion Wave
          </Typography>
          <Typography
            sx={{ "--animate-duration": "2s", "--animate-delay": "0.6s" }}
            fontWeight={"bold"}
            variant="h4"
            className="animate__animated  animate__zoomIn  animate__slow  "
          >
            Desktop Intel Core i3
          </Typography>
          <Link
            sx={{
              "--animate-duration": "1s",
              "--animate-delay": "0.9s",
            }}
            to="/shop"
            style={{ pointerEvents: "auto" }}
            className="animate__animated   animate__wobble "
          >
            <Button variant="contained" color="primary">
              Shop Now
            </Button>
          </Link>
        </Box>
      </SwiperSlide>
      <SwiperSlide>
        {" "}
        <Box
          component="img"
          width={"100%"}
          height={"100%"}
          src="./public/images/slider-06.webp"
          alt="MainPhoto"
        />
        <Box
          key={activeIndex === 1 ? "slide2-active" : "slide2-inactive"}
          position={"absolute"}
          sx={{
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "center",
            zIndex: 5,
            pointerEvents: "none",
            gap: 2,
          }}
          paddingLeft={"25px"}
        >
          <Typography
            variant="h5"
            color="#0163d2"
            className="animate__animated  animate__fadeIn   animate__infinite"
          >
            Exclusive Offer -20% Off This Week
          </Typography>
          <Typography
            sx={{ "--animate-duration": "2s", "--animate-delay": "0.3s" }}
            variant="h5"
            className="animate__animated  animate__zoomIn  "
          >
            Samsung Mega Sale
          </Typography>
          <Typography
            sx={{ "--animate-duration": "2s", "--animate-delay": "0.6s" }}
            fontWeight={"bold"}
            variant="h4"
            className="animate__animated  animate__zoomIn  animate__slow  "
          >
            Galaxy S10 Plus
          </Typography>
          <Box display={"flex"} gap={2}>
            <Link
              to="/shop"
              sx={{
                "--animate-duration": "1s",
                "--animate-delay": "0.9s",
              }}
              style={{ pointerEvents: "auto" }}
              className="animate__animated   animate__wobble "
            >
              <Button variant="contained" color="primary">
                Shop Now
              </Button>
            </Link>
            <Link
              sx={{
                "--animate-duration": "1s",
                "--animate-delay": "0.9s",
              }}
              to="/shop"
              style={{ pointerEvents: "auto" }}
              className="animate__animated   animate__wobble "
            >
              <Button
                variant="outlined"
                sx={{
                  color: "0163d2",
                  backgroundColor: "transparent",
                  borderBlockColor: "#ddd",
                }}
              >
                View Collection
              </Button>
            </Link>
          </Box>
        </Box>
      </SwiperSlide>
    </Swiper>
  );
}
