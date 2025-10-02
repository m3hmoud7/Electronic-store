import { Box, Button } from "@mui/material";
import { Typography } from "@mui/material";
import TopRateProduct from "./TopRateProduct";

export default function SideBar() {
  const categories = [
    {
      tilte: "PRODUCT CATEGORIES",
      category: ["Computers & Laptops", "Mobile & Tablets", "TV & Radio"],
    },
    {
      tilte: "Product tags",
      tags: [" Laptops", "Computers", "Mobiles", "TV "],
    },
  ];
  return (
    <Box sx={{ width: "100%", display:"flex" , flexDirection:"column" , justifyContent:"space-between" , alignItems:"flex-start"  , gap: 10 }}>
      {categories.map((cat, index) => (
        <Box key={index} sx={{width: "100%"}}>
          <Typography
            sx={{ color: "#242424", fontSize: "16px", fontWeight: "600" }}
          >
            {cat.tilte}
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
          {cat.category && (
            <Box
              sx={{
                display: " flex",
                flexDirection: "column",
                justifyContent: "flex-start",
                alignItems: "flex-start",
                gap: 1,
              }}
            >
              {cat.category.map((ele, index) => (
                <Button
                  key={index}
                  variant="text"
                  disableRipple
                  sx={{
                    color: "#242424",
                    fontSize: "14px",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "ease-in-out .4s",
                    "&:hover": {
                      backgroundColor: "unset",
                      color: "#0163d2",
                    },
                  }}
                >
                  {ele}
                </Button>
              ))}
            </Box>
          )}
          {cat.tags && (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {cat.tags.map((tag, index) => (
                <Button
                  key={index}
                  variant="outlined"
                  sx={{
                    minWidth: "auto",
                    height: "25px",
                    color: "#999",
                    fontSize: "13px",
                    fontWeight: "600",
                    padding: "0px 14px",
                    border: "2px #999 solid",
                    borderRadius: "5px",
                    cursor: "pointer !important",
                    transition: "ease-in-out .4s",
                    "&:hover": {
                      color: "#fff",
                      background: "#0163d2",
                      border: "2px #0163d2 solid",
                      borderRadius: "5px",
                    },
                  }}
                >
                  {tag}
                </Button>
              ))}
            </Box>
          )}
        </Box>
      ))}

      <TopRateProduct />
    </Box>
  );
}
