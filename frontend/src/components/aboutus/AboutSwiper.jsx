import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./styles.css"
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import SwiperContnet from "./SwiperContnet";
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';

export default function AboutSwiper() {
  const persons = [
    {
      title: "Client Testimonials",
      src: "./images/image1.png",
      alt: "image1",
      srcTwo: <FormatQuoteIcon/>,
      altTwo: "quote",
      desc: "These guys have been absolutely outstanding. Perfect Themes and the best of all that you have many options to choose! Best Support team ever! Very fast responding! Thank you very much! I highly recommend this theme and these people!",
      mainName: "John Sullivan",
      mainDesc: "Customer",
    },
    {
      title: "Client Testimonials",
      src: "./images/image2.png",
      alt: "image2",
      srcTwo: <FormatQuoteIcon/>,
      altTwo: "quote",
      desc: "Code, template and others are very good. The support has served me immediately and solved my problems when I need help. Are to be congratulated.",
      mainName: "Jenifer Brown",
      mainDesc: "Manager of AZ",
    },
    {
      title: "Client Testimonials",
      src: "./images/image3.png",
      alt: "image3",
      srcTwo: <FormatQuoteIcon/>,
      altTwo: "quote",
      desc: "Support and response has been amazing, helping me with several issues I came across and got them solved almost the same day. A pleasure to work with them!",
      mainName: "Kathy Young",
      mainDesc: "CEO of SunPark",
    },
  ];

  return (
    <Swiper
      centeredSlides={true}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      pagination={{ clickable: true }}
      navigation={false}
      modules={[Autoplay, Pagination, Navigation]}
      className="mySwiper"
      style={{ marginTop:"100px"  ,  height: "500px" , marginBottom:"50px"}}
    >
      {persons.map((person, index) => (
        <SwiperSlide key={index}>
          <SwiperContnet person={person} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
