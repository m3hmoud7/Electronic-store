import { Box } from "@mui/material";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

export default function BannerCarousel() {
  const logos = [
    {
      src: "./images/brandone.png",
      alt: "one",
    },
    {
      src: "./images/brandtwo.png",
      alt: "two",
    },
    {
      src: "./images/brandthree.png",
      alt: "three",
    },
    {
      src: "./images/brandfour.png",
      alt: "four",
    },
    {
      src: "./images/brandfive.png",
      alt: "five",
    },
    {
      src: "./images/brandsix.png",
      alt: "six",
    },
    {
      src: "./images/brandseven.png",
      alt: "seven",
    },
  ];
  return (
    <Carousel
      additionalTransfrom={0}
      arrows
      autoPlaySpeed={3000}
      centerMode={false}
      className=""
      containerClass="container"
      dotListClass=""
      draggable
      focusOnSelect={false}
      infinite={false}
      keyBoardControl
      minimumTouchDrag={80}
      pauseOnHover
      renderArrowsWhenDisabled={false}
      renderButtonGroupOutside={false}
      renderDotsOutside={false}
      responsive={{
        desktop: {
          breakpoint: { max: 3000, min: 1024 },
          items: 5,
          partialVisibilityGutter: 0,
        },
        tablet: {
          breakpoint: { max: 1024, min: 464 },
          items: 2,
        },
        mobile: {
          breakpoint: { max: 464, min: 0 },
          items: 1,
        },
      }}
      rewind={false}
      rewindWithAnimation={false}
      rtl={false}
      shouldResetAutoplay
      showDots={false}
      sliderClass=""
      slidesToSlide={1}
      swipeable
      itemClass=""
    >
      {logos.map((logo, index) => (
        <Box key={index} >
          <Box
            component="img"
            width="150px"
            height="70px"
            alt={logo.alt}
            src={logo.src}
            sx={
              
              
              {
                transition:"ease-in-out .5s",
                cursor:"pointer",
                
                
                "&:hover":{
                transform:"scale(1.1)"
            }}} 
          />
        </Box>
      ))}
    </Carousel>
  );
}
