import { Container, Stack, Box, Typography } from "@mui/material";

export default function Icons() {
  const icons = [
    {
      src: "./public/images/delivery.png",
      alt: "delivery",
      title: "Free Delivery",
      desc: "Free shipping on all order",
    },
    {
      src: "./public/images/support.png",
      alt: "Supoort",
      title: "Online Support 24/7",
      desc: "Support online 24 hours a day",
    },
    {
      src: "./public/images/money.png",
      alt: "MoneyBack",
      title: "Money Return",
      desc: "Back guarantee under 7 days",
    },
    {
      src: "./public/images/f4.png",
      alt: "MemberProfits",
      title: "Member Discount",
      desc: "Onevery order over $120.00",
    },
  ];
  return (

      <Stack marginTop={"20px"} width={"100%"} direction={"row"} justifyContent={"space-between"} >
        {icons.map((icon, index) => (
          <Box key={index}  sx={{display: "flex" , gap: 2}} >
            <Box>
              <Box component="img" src={icon.src} alt={icon.alt} />
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              <Typography
                sx={{ color: "#0163d2", fontSize: "14px", fontWeight: "500" }}
              >
                {icon.title}
              </Typography>
              <Typography sx={{ color: "#959595", fontSize: "13px" }}>
                {icon.desc}
              </Typography>
            </Box>
          </Box>
        ))}
      </Stack>

  );
}
