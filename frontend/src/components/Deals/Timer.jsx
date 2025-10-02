import Countdown from "react-countdown";
import { Grid, Paper, Typography } from "@mui/material";

export default function Timer() {
  const targetDate = new Date("2025-09-30T00:00:00");

  const renderer = ({ days, hours, minutes, seconds }) => (
    <Grid container spacing={2} justifyContent="center" textAlign="center">
      {[
        { label: "Days", value: days },
        { label: "Hours", value: hours },
        { label: "Minutes", value: minutes },
        { label: "Seconds", value: seconds },
      ].map((unit) => (
        <Grid item key={unit.label}>
        
          <Paper
            elevation={3}
            sx={{
              width: 50,
              height: 50,
              borderRadius: "50%",
              backgroundColor: "#f1f1f1",
              color: "#363535ff",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
       
            <Typography
              variant="body1"
              component="div"
              sx={{ fontSize: 14, lineHeight: 1 }}
            >
              {unit.value.toString().padStart(2, "0")}
            </Typography>
          </Paper>

 
          <Typography
            variant="caption"
            component="div"
            sx={{ textAlign: "center", mt: 0.5 }}
          >
            {unit.label}
          </Typography>
        </Grid>
      ))}
    </Grid>
  );

  return <Countdown date={targetDate} renderer={renderer} />;
}
