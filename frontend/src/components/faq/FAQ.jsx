import React from "react";
import {
  Stack,
  Accordion,
  Container,
  Typography,
  AccordionSummary,
  AccordionDetails,
  Box,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function FAQ() {
  const questions = [
    {
      title: "Nam liber tempor cum soluta nobis ?",
      desc: ` Adipiscing lacus ut elementum, nec duis, tempor litora turpis
              dapibus. Imperdiet cursus odio tortor in elementum. Egestas nunc
              eleifend feugiat lectus laoreet, vel nunc taciti integer cras. Hac
              pede dis, praesent nibh ac dui mauris sit. A nullam ut, tempus
              nulla. Rutrum orci sit commodo vivamus quam adipiscing,
              ullamcorper magna donec integer eget mauris quisque.`,
    },
    {
      title: "Typi non habent claritatem insitam est usus legentis ?",
      desc: ` Adipiscing lacus ut elementum, nec duis, tempor litora turpis
              dapibus. Imperdiet cursus odio tortor in elementum. Egestas nunc
              eleifend feugiat lectus laoreet, vel nunc taciti integer cras. Hac
              pede dis, praesent nibh ac dui mauris sit. A nullam ut, tempus
              nulla. Rutrum orci sit commodo vivamus quam adipiscing,
              ullamcorper magna donec integer eget mauris quisque.`,
    },
    {
      title: "Quod mazim placerat facer possim assum ?",
      desc: ` Adipiscing lacus ut elementum, nec duis, tempor litora turpis
              dapibus. Imperdiet cursus odio tortor in elementum. Egestas nunc
              eleifend feugiat lectus laoreet, vel nunc taciti integer cras. Hac
              pede dis, praesent nibh ac dui mauris sit. A nullam ut, tempus
              nulla. Rutrum orci sit commodo vivamus quam adipiscing,
              ullamcorper magna donec integer eget mauris quisque.`,
    },
    {
      title: "Vitae ultricies gravida id justo consequat enim ?",
      desc: ` Adipiscing lacus ut elementum, nec duis, tempor litora turpis
      dapibus. Imperdiet cursus odio tortor in elementum. Egestas nunc
      eleifend feugiat lectus laoreet, vel nunc taciti integer cras. Hac
      pede dis, praesent nibh ac dui mauris sit. A nullam ut, tempus
      nulla. Rutrum orci sit commodo vivamus quam adipiscing,
      ullamcorper magna donec integer eget mauris quisque.`,
    },
    {
      title: "Nam pellentesque aliquam metus?",
      desc: ` Adipiscing lacus ut elementum, nec duis, tempor litora turpis
      dapibus. Imperdiet cursus odio tortor in elementum. Egestas nunc
      eleifend feugiat lectus laoreet, vel nunc taciti integer cras. Hac
      pede dis, praesent nibh ac dui mauris sit. A nullam ut, tempus
      nulla. Rutrum orci sit commodo vivamus quam adipiscing,
      ullamcorper magna donec integer eget mauris quisque.`,
    },
    {
      title: "Aenean elit orci, efficitur quis nisl at?",
      desc: ` Adipiscing lacus ut elementum, nec duis, tempor litora turpis
      dapibus. Imperdiet cursus odio tortor in elementum. Egestas nunc
      eleifend feugiat lectus laoreet, vel nunc taciti integer cras. Hac
      pede dis, praesent nibh ac dui mauris sit. A nullam ut, tempus
      nulla. Rutrum orci sit commodo vivamus quam adipiscing,
      ullamcorper magna donec integer eget mauris quisque.`,
    },
    {
      title: " Morbi gravida, nisi id fringilla ultricies, elit lorem?",
      desc: ` Adipiscing lacus ut elementum, nec duis, tempor litora turpis
              dapibus. Imperdiet cursus odio tortor in elementum. Egestas nunc
              eleifend feugiat lectus laoreet, vel nunc taciti integer cras. Hac
              pede dis, praesent nibh ac dui mauris sit. A nullam ut, tempus
              nulla. Rutrum orci sit commodo vivamus quam adipiscing,
              ullamcorper magna donec integer eget mauris quisque.`,
    },
  ];
  return (
    <Stack marginTop={"30px"}  >
      <Container  >
        <Typography
          mb={3}
          fontSize={"34px"}
          color="#242424"
          fontWeight={"600"}
          textAlign={"center"}
        >
          Frequently Questions
        </Typography>
        <Box>
          <Box>
            <Typography
              fontSize={"21px"}
              color="#242424"
              fontWeight={"600"}
              textAlign={"left"}
              gutterBottom
            >
              Below are frequently asked questions, you may find the answer for
              yourself
            </Typography>
            <Typography
              mb={2}
              fontSize={"14px"}
              color="#999"
              fontWeight={"500"}
              textAlign={"left"}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec id
              erat sagittis, faucibus metus malesuada, eleifend turpis. Mauris
              semper augue id nisl aliquet, a porta lectus mattis. Nulla at
              tortor augue. In eget enim diam. Donec gravida tortor sem, ac
              fermentum nibh rutrum sit amet. Nulla convallis mauris vitae
              congue consequat. Donec interdum nunc purus, vitae vulputate arcu
              fringilla quis. Vivamus iaculis euismod dui.
            </Typography>
          </Box>
        </Box>
        <Box>
          {questions.map((ques, index) => (
            <Accordion
              sx={{
                marginBottom: "15px",
                backgroundColor: "#f2f2f2  ",
                border: "none",

                boxShadow: "none",
                borderRadius: "5px",
                "&:before": {
                  display: "none",
                },
              }}
              key={index}
            >
              <AccordionSummary
                expandIcon={
                  <ExpandMoreIcon
                    sx={{
                      transition: "color .3s",
                      ".Mui-expanded &": {
                        color: "#fff",
                      },
                    }}
                  />
                }
                aria-controls="panel1-content"
                id="panel1-header"
                sx={{
                  transition: "all .4s ease-in-out",
                  "&:hover, &.Mui-focusVisible": {
                    backgroundColor: "#0163d2",
                    color: "#fff",
                    borderRadius: "5px",
                  },
                  "&.Mui-expanded": {
                    backgroundColor: "#0163d2",
                    color: "#fff",
                    borderRadius: "5px",
                  },
                  "&:not(.Mui-expanded).Mui-focusVisible": {
                    backgroundColor: "transparent",
                    color: "inherit",
                    borderRadius: "5px",
                  },
                }}
              >
                <Typography sx={{ fontSize: "16px" }} component="span">
                  {ques.title}
                </Typography>
              </AccordionSummary>
              <AccordionDetails
                sx={{
                  color: "#999",
                  fontSize: "14px",
                  backgroundColor: "#fff",
                }}
              >
                {ques.desc}
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Container>
      <Box
        component="hr"
        style={{
          border: "none",
          height: ".5px",
          backgroundColor: "#9999998a",
          width:"100%",
          marginBottom: "50px",
          marginTop: "100px",
        }}
      />
    </Stack>
  );
}
