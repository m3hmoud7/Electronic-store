import { Container, Grid, Stack, Box } from "@mui/material";
import WishListTable from "./WishListTable";

export default function WishList() {
  return (
    <Stack>
      <Container sx={{ marginTop: "90px" }}>
        <Grid container>
          <Grid item size={{ xs: 12, sm: 12, md: 12 }}>
            <WishListTable />
          </Grid>
        </Grid>
      </Container>
      <Box
        component="hr"
        style={{
          border: "none",
          height: ".5px",
          backgroundColor: "#9999998a",
          marginBottom: "35px",
          marginTop: "120px",
        }}
      />
    </Stack>
  );
}
