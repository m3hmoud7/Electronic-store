import { Stack } from "@mui/material";
import NavBar from "./NavBar";
import SearchSection from "./SearchSection";

export default function MiddleHeader() {
  return (
    <Stack>
      <NavBar />
      <SearchSection/>
    </Stack>
  );
}
