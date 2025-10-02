import React from "react";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
export default function ButtonCounter() {
  const [count, setCount] = useState(0);

  return (
    <Box marginTop={"50px"}>
      <Box sx={{ display: "flex", gap: 3 }}>
        <Box
          sx={{
            height: "42px",
            width: "140px",
            border: "1px solid #999",
            borderRadius: "5px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "transparent",
          }}
        >
          <Box
            sx={{
              width: "85%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {count}
          </Box>
          <Box sx={{ width: "25px", height: "42px" }}>
            <button
              style={{
                width: "25px",
                height: "21px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "transparent",
                border: "1px solid #999",
                borderTopRightRadius: "2px",
                cursor: "pointer",
                transition: "ease-in-out .4s",
                "&:hover": {
                  color: "#0163d2",
                },
              }}
              onClick={() => setCount((prev) => prev + 1)}
            >
              <AddIcon
                sx={{
                  transition: "ease-in-out .4s",
                  "&:hover": {
                    color: "#0163d2",
                    backgroundColor: "#99999964",
                  },
                }}
              />
            </button>
            <button
              style={{
                width: "25px",
                height: "21px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "transparent",
                border: "1px solid #999",
                borderTopLeftRadius: "2px",
                cursor: "pointer",
              }}
              onClick={() => setCount((prev) => (prev > 0 ? prev - 1 : 0))}
            >
              <RemoveIcon
                sx={{
                  transition: "ease-in-out .4s",
                  "&:hover": {
                    color: "#0163d2",
                    backgroundColor: "#99999964",
                  },
                }}
              />
            </button>
          </Box>
        </Box>
        <Box width={"250px"} height={"45px"}>
          <Button
            sx={{
              color: "#fff",
              width: "100%",
              height: "100%",
              backgroundColor: "#0163d2",
              border: "#0163d2 2px solid",
              borderRadius: "3px",
              fontWeight: "700",
              transition: "ease-in-out .3s",
              "&:hover": {
                backgroundColor: "#000",
                border: "#000 2px solid",
              },
            }}
          >
            {" "}
            ADD TO CART
          </Button>
        </Box>
      </Box>
      <Button
        sx={{
          display: "flex",
          alignItems: "center",
          textTransform: "none", 
          color: "#999",
          marginTop:"10px", 
          "&:hover": {
            color: "#0163d2",
            backgroundColor: "transparent",
          },
        }}
      >
        <FavoriteBorderIcon sx={{ fontSize: "20px", mr: 1 }} />
        <Typography sx={{ fontSize: "14px" }}>Add to Wishlist</Typography>
      </Button>
    </Box>
  );
}
