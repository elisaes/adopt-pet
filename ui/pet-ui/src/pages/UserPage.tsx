import {
  Box,
  Card,
  CardContent,
  Typography,
  Divider,
  Avatar,
} from "@mui/material";
import { useUser } from "../context/UserContext";

export const UserPage = () => {
  const { user } = useUser();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(160deg, rgba(113, 167, 229, 0.15), rgba(63, 202, 207, 0.1))",
        p: 4,
      }}
    >
      {user && (
        <Card
          sx={{
            width: 450,
            borderRadius: 4,
            boxShadow: "0 8px 32px rgba(95, 46, 138, 0.2)",
            border: "1px solid rgba(95, 46, 138, 0.15)",
          }}
        >
          <CardContent>
            <Box
              sx={{ display: "flex", flexDirection: "column", gap: 2, p: 2 }}
            >
              {/* Avatar */}
              <Box sx={{ display: "flex", justifyContent: "center", mb: 1 }}>
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    background: "linear-gradient(135deg, #F620EE, #5F2E8A)",
                    fontSize: "2rem",
                  }}
                >
                  {user.username[0].toUpperCase()}
                </Avatar>
              </Box>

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
                {user.username}
              </Typography>

              <Divider sx={{ borderColor: "rgba(95, 46, 138, 0.2)" }} />

              {Object.entries(user).map(([key, value]) => {
                if (key === "userPets") return null;
                return (
                  <Box
                    key={key}
                    sx={{ display: "flex", alignItems: "center", gap: 1 }}
                  >
                    <Typography
                      variant="body1"
                      sx={{
                        textTransform: "capitalize",
                        minWidth: 100,
                        color: "#5F2E8A",
                        fontWeight: "bold",
                      }}
                    >
                      {key}:
                    </Typography>
                    <Typography variant="body1">{value.toString()}</Typography>
                  </Box>
                );
              })}
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};
