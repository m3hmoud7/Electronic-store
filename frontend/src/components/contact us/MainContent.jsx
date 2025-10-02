import { Box, Typography } from "@mui/material";

export default function MainContent() {
  const fields = [
    {
      title: (
        <label style={{ color: "#999", fontSize: "14px" }}>
          Your Name (required)
        </label>
      ),
      ele: (
        <input
          type="text"
          style={{
            width: "770px",
            height: "50px",
            padding: "0px 15px",
            marginTop: "10px",
            backgroundColor: "#fff",
            border: "1px solid #999",
          }}
        />
      ),
    },
    {
      title: (
        <label style={{ color: "#999", fontSize: "14px" }}>
          Your Email (required)
        </label>
      ),
      ele: (
        <input
          type="email"
          style={{
            width: "770px",
            height: "50px",
            padding: "0px 15px",
            marginTop: "10px",
            backgroundColor: "#fff",
            border: "1px solid #999",
          }}
        />
      ),
    },
    {
      title: <label style={{ color: "#999", fontSize: "14px" }}>Subject</label>,
      ele: (
        <input
          type="text"
          style={{
            width: "770px",
            height: "50px",
            padding: "0px 15px",
            marginTop: "10px",
            backgroundColor: "#fff",
            border: "1px solid #999",
          }}
        />
      ),
    },
    {
      title: (
        <label style={{ color: "#999", fontSize: "14px" }}>Your Message</label>
      ),
      ele: (
        <textarea
          style={{
            width: "770px",
            height: "200px",
            padding: "15px",
            marginTop: "10px",
            backgroundColor: "#fff",
            border: "1px solid #999",
          }}
        />
      ),
    },
  ];
  return (
    <Box marginLeft={"150px"} >
      <Typography
        sx={{ color: "#242424", fontWeight: "600", fontSize: "24px" }}
      >
        Tell Us Your Message
      </Typography>
      <form onSubmit={(event)=> (
        event.preventDefault()
      )}>
        <Box 
          component="hr"
          style={{
            border: "none",
            height: ".5px",
            backgroundColor: "#9999998a",
            width: "100%",
            marginBottom: "30px",
            marginTop: "15px",
          }}
        />
        {fields.map((field, index) => (
          <Box key={index}  marginBottom={"40px"} >
            {field.title}
            {field.ele}
          </Box>
        ))}
        <Box component="button"  type="submit" sx={{  width:"110px" , fontSize:"16px" , fontWeight:"600" ,  height:"50px" ,  borderRadius:"5px" , transition:"ease-in-out .4s" , backgroundColor:"unset" , cursor:"pointer",  border:"1px #999 solid " , color:"#323232"  , "&:hover":{
            backgroundColor:"#0163d2"  , color:"#fff" , borderRadius:"5px"
        } }}>Send</Box>
      </form>
    </Box>
  );
}
