import {
  Box,
  Card,
  CardContent,
  TextField,
  Typography,
  Link,
} from "@mui/material";
import { useState } from "react";
import type { RegisterUser } from "../types/auth";
import type { User } from "../types/user";
import { CustomButton } from "../components/CustomButton";
import { register } from "../services/authService";
import { useUser } from "../context/UserContext";
import { CustomAlert } from "../components/CustomAlert";
import { useNavigate } from "react-router-dom";

export const RegisterPage = () => {
  const navigate = useNavigate();
  const [registerUser, setRegisterUser] = useState<RegisterUser>({
    username: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState(false);
  const { setUser } = useUser();

  const handleClick = async () => {
    try {
      const user: User = await register(registerUser);
      setUser(user);
      navigate("/");
    } catch (e) {
      setError(true);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRegisterUser({ ...registerUser, [e.target.name]: e.target.value });
  };

  const textFieldSx = {
    "& .MuiOutlinedInput-root": {
      "&.Mui-focused fieldset": { borderColor: "#5F2E8A" },
    },
    "& .MuiInputLabel-root.Mui-focused": { color: "#5F2E8A" },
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
          borderRadius: 4,
          boxShadow: "0 8px 32px rgba(95, 46, 138, 0.2)",
          border: "1px solid rgba(95, 46, 138, 0.15)",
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
              🐾 Create an Account
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              textAlign="center"
            >
              Join us to find your perfect pet!
            </Typography>

            <TextField
              label="Username"
              name="username"
              value={registerUser.username}
              onChange={handleChange}
              fullWidth
              sx={textFieldSx}
            />
            <TextField
              label="Email"
              name="email"
              value={registerUser.email}
              onChange={handleChange}
              fullWidth
              sx={textFieldSx}
            />
            <TextField
              label="Password"
              name="password"
              type="password"
              value={registerUser.password}
              onChange={handleChange}
              fullWidth
              sx={textFieldSx}
            />

            <CustomButton label="Register" onClick={handleClick} />

            <Typography
              variant="body2"
              textAlign="center"
              color="text.secondary"
            >
              Already have an account?{" "}
              <Link
                onClick={() => navigate("/auth/login")}
                sx={{ cursor: "pointer", color: "#F620EE" }}
              >
                Login
              </Link>
            </Typography>
          </Box>
        </CardContent>
      </Card>

      <CustomAlert
        open={error}
        autoHideDuration={2000}
        onClose={() => setError(false)}
        message="Error creating user, please try again later"
        severity="error"
      />
    </Box>
  );
};
