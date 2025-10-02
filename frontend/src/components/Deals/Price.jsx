import { Box, Link, Typography } from "@mui/material";
import { Link as Navlink} from "react-router-dom";

export default function Price() {
  return (
    <Box>
        <Link  sx={{textDecoration: "none",  fontWeight:"700" ,color:"#242424" , "&:hover":{color:"#0163d2"}}} component={Navlink} to="/shop">Cras neque metus eugiat felis lorem laoreet</Link>
        <Typography fontWeight={700} sx={{color:"#000"}}> <Typography component="del"  >$70.00</Typography>  $60.00</Typography>

    </Box>
  )
}
