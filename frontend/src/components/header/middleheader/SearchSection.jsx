import { Stack, Box, Container, Paper, InputBase, Badge } from "@mui/material";
import { Link } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import LocalMallOutlinedIcon from "@mui/icons-material/LocalMallOutlined";

export default function SearchSection() {
  return (
    <Stack paddingTop={"10px"} marginTop={"15px"}>
      <Container
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Link to="/home">
            <img width={"170px"} src="./public/images/logo.png" alt="Logo" />
          </Link>
        </Box>
        <Box>
          <Paper
            sx={{
              display: "flex",
              alignItems: "center",
              width: 600,
              height: 50,
              borderRadius: "5px",
            }}
          >
            <InputBase
              sx={{ ml: 1, flex: 1 }}
              placeholder="Search Product......."
              inputProps={{ "aria-label": "search" }}
            />
            <Box
              sx={{
                width: "70px",
                height: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                transition: "all",
                borderRadius: "2.54px",
                backgroundColor: "#0163d2",
                "&:hover": {
                  backgroundColor: "#5c340dff",
                  cursor: "pointer",
                },
              }}
              aria-label="search"
            >
              <SearchIcon sx={{ color: "#fff" }} />
            </Box>
          </Paper>
        </Box>
        <Box
          marginRight={"100px"}
          display={"flex"}
          textAlign={"center"}
          gap={3.5}
        >
          <Badge
            anchorOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            sx={{
              "& .MuiBadge-badge": {
                transform: "translate(10%, -10%)",
              },
            }}
            color="secondary"
            badgeContent={0}
            showZero
          >
            <FavoriteBorderOutlinedIcon
              sx={{ fontSize: 40, color: "#000", opacity: 0.7 }}
            />
          </Badge>
          <Badge
            anchorOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            sx={{
              "& .MuiBadge-badge": {
                transform: "translate(10%, -10%)",
              },
            }}
            color="secondary"
            badgeContent={0}
            showZero
          >
            <LocalMallOutlinedIcon
              sx={{ fontSize: 40, color: "#000", opacity: 0.7 }}
            />
          </Badge>
        </Box>
      </Container>
    </Stack>
  );
}
