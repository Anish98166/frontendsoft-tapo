import { Box, Button } from "@mui/material";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router";

const Login = () => {
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");

  let navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    let data = {
      email: email,
      password: password,
    };
    try {
      let result = await axios({
        url: "https://api.tapobhumitechno.com/api/login",
        method: "POST",
        data: data,
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });
      console.log(result);
      setEmail("");
      setPassword("");
      if (result.data.token) {
        localStorage.setItem("token", result.data.token); // Store token
        navigate("/create"); // Redirect after login
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <Box component="section" sx={{ p: 2, border: "1px dashed grey" }}>
      <h1>Login Form</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
        </div>
        <br />
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
        </div>
        <br />
        <Button variant="contained" type="submit">
          Login
        </Button>
      </form>
    </Box>
  );
};

export default Login;
