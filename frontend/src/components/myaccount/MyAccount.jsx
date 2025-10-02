import { Container, Grid, Stack , Box } from "@mui/material";
import React from "react";
import Login from "./login/Login";
import Register from "./register/Register";

export default function MyAccount() {
  return (
    <Stack>
      <Container sx={{ marginTop: "100px" }}>
        <Grid container spacing={10}>
          <Grid item size={{ xs: 12, sm: 12, md: 6 }}>
            <Login />
          </Grid>
          <Grid item size={{ xs: 12, sm: 12, md: 6 }}>
            <Register />
          </Grid>
        </Grid>
      </Container>
      <Box
        component="hr"
        style={{
          border: "none",
          height: ".5px",
          backgroundColor: "#9999998a",
          width: "100%",
          marginBottom: "60px",
          marginTop: "110px",
        }}
      />
    </Stack>
  );
}
