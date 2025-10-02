import { Button } from "@mui/material";

export default function WishListButton() {
  return (
    <Button
      type="submit"
      variant="outlined"
      sx={{
        width: "200px",
        height: "65px",
        color: "#242424",
        fontSize: "14px",
        fontWeight: "600",
        padding: "16px 35px",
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
      Add To Cart{" "}
    </Button>
  );
}
