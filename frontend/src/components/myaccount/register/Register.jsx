import { Typography, Box, TextField } from "@mui/material";
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import ButtonAccount from "../ButtonAccount";

export default function Register() {


  const handleSubmit =(values , {resetForm})=>(
    console.log(values) , 
    resetForm()
  )
      const Validation =Yup.object({

        username:Yup.string().required(),
        email:Yup.string().email().required(),
        password:Yup.string().required().min(8, "Password must be at least 8 characters")
      .max(15, "Password must be at most 15 characters"),
      })
  return (



    <Box sx={{ width: "100%" }}>
      <Box>
        <Typography
          sx={{ color: "#242424", fontSize: "22px", fontWeight: "bold" }}
        >
          Register
        </Typography>
        <Box
          component="hr"
          style={{
            border: "none",
            height: ".5px",
            backgroundColor: "#9999998a",
            width: "100%",
            marginBottom: "30px",
          }}
        />
      </Box>

      <Formik
        onSubmit={handleSubmit}
        validationSchema={Validation}
        style={{ width: "100%" }}
        initialValues={{
          username:"", 
          email: "",
          password: "",
        }}
      >
        <Form style={{ width: "100%" }}>
          <Box>
            <Typography
              sx={{ color: "#999", fontSize: "14px", fontWeight: "600" }}
            >
              Username
            </Typography>
            <Field
              as={TextField}
              name="username"
              type="text"
              placeholder="Enter Your UserName"
              sx={{ marginBottom: "30px", width: "100%" }}
            />
          </Box>
          <Box>
            <Typography
              sx={{ color: "#999", fontSize: "14px", fontWeight: "600" }}
            >
              Email address
            </Typography>
            <Field
              as={TextField}
              name="email"
              type="email"
              placeholder="Enter Your Email"
              sx={{ marginBottom: "30px", width: "100%" }}
            />
          </Box>
          <Box>
            <Typography
              sx={{ color: "#999", fontSize: "14px", fontWeight: "600" }}
            >
              Password{" "}
            </Typography>
            <Field
              as={TextField}
              name="password"
              type="password"
              placeholder="Enter Your Password"
              sx={{ marginBottom: "30px", width: "100%" }}
            />
          </Box>
          <ButtonAccount text={"Register"} />
        </Form>
      </Formik>
    </Box>
  );
}
