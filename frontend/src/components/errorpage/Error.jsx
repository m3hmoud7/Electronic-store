import { Container, Stack, Typography, Box, Button, Link } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { NavLink } from "react-router-dom";

export default function Error() {
  return (
    <Stack height={"100vh"}>
      <Container
        sx={{
          display: "flex",
          height: "100%",
          flexDirection: "column",
          gap: 5,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography
          variant="h3"
          sx={{
            color: "#323232",
            marginBottom: "18px",
            textTransform: "uppercase",
            fontWeight: 600,
            lineHeight: 1,
          }}
        >
          OOPS! PAGE NOT BE FOUND
        </Typography>
        <Typography
          sx={{
            color: "#323232",
            fontWeight: 400,
            lineHeight: 1,
            fontSize: "18px",
          }}
        >
          Sorry but the page you are looking for does not exist, has been
          removed, changed or is temporarily unavailable.
        </Typography>
        <Box
          sx={{
            border: "1px  solid #999",
            width: "500px",
            height: "50px",
            borderRadius: "5px",
          }}
        >
          <Box
            component="input"
            type="email"
            placeholder="Search"
            sx={{
              width: "85%",
              height: "100%",
              border: "none",
              outline: "none",
              padding: "0 10px",
              backgroundColor: "transparent",
              color: "#000",
            }}
          />
          <Button
            variant="outlined"
            sx={{
              border: "none",
              color: "#999",
              width: "15%",
              height: "100%",

              "&:hover": {
                color: "#0163d2",
              },
            }}
          >
            <SearchIcon />
          </Button>
        </Box>
        <Box>
          <Link component={NavLink} to="/home">
            <Button
              variant="outlined"
              sx={{
                color: "#fff",
                width: "220px",
                height: "45px",
                borderRadius: "50px",
                textTransform: "capitalize",
                backgroundColor: "#0163d2",
                padding: "14px 20px 13px",
                "&:hover": {
                  backgroundColor: "#000",
                },
              }}
            >
              Back To Home page
            </Button>
          </Link>
        </Box>
      </Container>
      <Box
        component="hr"
        style={{

          border: "none",
          height: ".5px",
          backgroundColor: "#9999998a",
          marginBottom: "35px",
          marginTop:"60px"
        }}
      />
    </Stack>
  );
}
