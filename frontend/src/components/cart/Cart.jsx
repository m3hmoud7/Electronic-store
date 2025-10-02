import { Container, Stack  , Grid} from "@mui/material";
import React from "react";
import CartTable from "./CartTable";

export default function Cart() {
  return (
    <Stack>
      <Container sx={{ marginTop:"90px" }}>
        <Grid container>
          <Grid item size={{ xs: 12, sm: 12, md: 12 }}>
            <CartTable />
          </Grid>
        </Grid>
      </Container>
    </Stack>
  );
}
