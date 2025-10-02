import { Stack, Typography, Box } from "@mui/material";
import { useState } from "react";
import styles from "./laptopbutton.module.css";

export default function LaptopCarousel() {
  const [active, setActive] = useState(0);
  const buttons = ["LAPTOP", "DESKTOP", "MONITORS"];
  return (
    <Stack  >
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Typography
          sx={{
            color: "#000000d2",
            textTransform: "uppercase",
            fontWeight: "700",
            letterSpacing: "1.2px",
            fontSize: "20px",
          }}
        >
          COMPUTERS & LAPTOPS
        </Typography>

        <Box>
          <div
            style={{
              display: "flex",
              gap: "10px",
              justifyContent: "center",
            }}
          >
            {buttons.map((btn, index) => (
              <button
                key={btn}
                onClick={() => setActive(index)}
                className={`${styles.btn} ${
                  active === index ? styles.active : ""
                }`}
              >
                {btn}
              </button>
            ))}
          </div>
        </Box>
      </Box>
      <hr style={{ marginTop: "19.8px", marginBottom: "40px" }} />
    </Stack>
  );
}
