import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useState } from "react";
import MenuIcon from "@mui/icons-material/Menu";

export const Navbar = () => {
  const navigate = useNavigate();
  const { user, setUser } = useUser();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    setUser(null);
    navigate("/");
    handleClose();
  };

  const handleNavigate = (path: string) => {
    navigate(path);
    handleClose();
  };

  return (
    <AppBar
      position="static"
      sx={{
        background: "rgba(246, 32, 238, 0.1)",
        backdropFilter: "blur(8px)",
        boxShadow: "0 2px 12px rgba(246, 32, 238, 0.5)",
      }}
    >
      <Toolbar>
        <Typography
          variant="h6"
          fontWeight="bold"
          sx={{ flexGrow: 1, cursor: "pointer", color: "#5F2E8A" }}
          onClick={() => handleNavigate("/")}
        >
          🐾 PetAdopt
        </Typography>

        <IconButton onClick={handleOpen} sx={{ color: "#5F2E8A" }}>
          <MenuIcon />
        </IconButton>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleClose}
        >
          {user
            ? [
                <MenuItem key="profile" onClick={() => handleNavigate("/user")}>
                  Profile
                </MenuItem>,
                <MenuItem
                  key="myPets"
                  onClick={() => handleNavigate("/user/myPets")}
                >
                  My Pets
                </MenuItem>,
                <MenuItem key="logout" onClick={handleLogout}>
                  Logout
                </MenuItem>,
              ]
            : [
                <MenuItem
                  key="register"
                  onClick={() => handleNavigate("/auth/register")}
                >
                  Register
                </MenuItem>,
                <MenuItem
                  key="login"
                  onClick={() => handleNavigate("/auth/login")}
                >
                  Login
                </MenuItem>,
              ]}
        </Menu>
      </Toolbar>
    </AppBar>
  );
};
