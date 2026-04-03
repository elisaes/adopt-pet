import {
  Box,
  Card,
  CardContent,
  TextField,
  Typography,
  Link,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import type { LoginUser } from "../types/auth";
import { useState } from "react";
import { CustomButton } from "../components/CustomButton";
import { login } from "../services/authService";
import type { User } from "../types/user";
import { useUser } from "../context/UserContext";
import axios from "axios";
import { CustomAlert } from "../components/CustomAlert";

export const LoginPage = () => {
  const navigate = useNavigate();
  const [loginUser, setLoginUser] = useState<LoginUser>({
    email: "",
    password: "",
  });
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const { setUser } = useUser();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginUser({ ...loginUser, [e.target.name]: e.target.value });
  };

  const handleClick = async () => {
    try {
      const user: User = await login(loginUser);
      setUser(user);
      navigate("/");
    } catch (e) {
      if (axios.isAxiosError(e)) {
        if (e.response?.status === 404) {
          setErrorMessage("User not found");
        } else if (e.response?.status === 401) {
          setErrorMessage("Invalid password");
        } else {
          setErrorMessage("Something went wrong");
        }
      }
      setError(true);
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(160deg, rgba(113, 167, 229, 0.15), rgba(63, 202, 207, 0.1))",
      }}
    >
      <Card
        sx={{
          width: 400,
          borderRadius: 3,
          boxShadow: "0 8px 32px rgba(95, 46, 138, 0.2)",
        }}
      >
        <CardContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, p: 2 }}>
            <Typography
              variant="h5"
              fontWeight="bold"
              textAlign="center"
              sx={{
                background: "linear-gradient(135deg, #F620EE, #5F2E8A)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              🐾 Welcome Back!
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              textAlign="center"
            >
              Login to find your perfect pet
            </Typography>

            <TextField
              label="Email"
              name="email"
              value={loginUser.email}
              onChange={handleChange}
              fullWidth
              sx={{
                "& .MuiOutlinedInput-root": {
                  "&.Mui-focused fieldset": { borderColor: "#5F2E8A" },
                },
                "& .MuiInputLabel-root.Mui-focused": { color: "#5F2E8A" },
              }}
            />
            <TextField
              label="Password"
              name="password"
              type="password"
              value={loginUser.password}
              onChange={handleChange}
              fullWidth
              sx={{
                "& .MuiOutlinedInput-root": {
                  "&.Mui-focused fieldset": { borderColor: "#5F2E8A" },
                },
                "& .MuiInputLabel-root.Mui-focused": { color: "#5F2E8A" },
              }}
            />

            <CustomButton label="Login" onClick={handleClick} />

            <Typography
              variant="body2"
              textAlign="center"
              color="text.secondary"
            >
              Don't have an account?{" "}
              <Link
                onClick={() => navigate("/auth/register")}
                sx={{ cursor: "pointer", color: "#F620EE" }}
              >
                Register
              </Link>
            </Typography>
          </Box>
        </CardContent>
      </Card>

      <CustomAlert
        open={error}
        autoHideDuration={2000}
        onClose={() => {
          setError(false);
          setErrorMessage("");
        }}
        message={errorMessage}
        severity="error"
      />
    </Box>
  );
};
