import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  Card,
  CardContent,
  Typography,
  CardMedia,
  CircularProgress,
  Box,
  Link,
  Divider,
  Chip,
} from "@mui/material";
import { useState } from "react";
import type { Pet } from "../types/pet";
import { usePet } from "../hooks/usePet";
import { CustomButton } from "../components/CustomButton";
import { adoptPet } from "../services/petService";
import { CustomAlert } from "../components/CustomAlert";
import { useUser } from "../context/UserContext";

export const PetDetailsPage = () => {
  const location = useLocation();
  const { petId } = useParams<{ petId: string }>();
  const [pet, setPet] = useState<Pet | null>(null);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const { user } = useUser();
  const navigate = useNavigate();
  usePet({ petId, setPet, pet: location.state?.pet });

  const handleClick = async () => {
    if (!user) {
      navigate("/auth/register");
      return;
    }
    try {
      if (!petId) return;
      await adoptPet(petId, user.id);
      setPet({ ...pet!, adopted: true });
      setSuccess(true);
    } catch (e) {
      setError(true);
    }
  };

  if (!pet)
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          background:
            "linear-gradient(160deg, rgba(113, 167, 229, 0.15), rgba(63, 202, 207, 0.1))",
        }}
      >
        <CircularProgress sx={{ color: "#F620EE" }} />
      </Box>
    );

  return (
    <>
      <Box
        sx={{
          minHeight: "100vh",
          background:
            "linear-gradient(160deg, rgba(113, 167, 229, 0.15), rgba(63, 202, 207, 0.1))",
          p: 4,
        }}
      >
        <Card
          sx={{
            display: "flex",
            borderRadius: 4,
            boxShadow: "0 8px 32px rgba(95, 46, 138, 0.2)",
            overflow: "hidden",
            border: "1px solid rgba(95, 46, 138, 0.15)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "stretch",
              width: "100%",
            }}
          >
            {/* Image */}
            <Box
              sx={{
                width: "45%",
                background:
                  "linear-gradient(160deg, rgba(113, 167, 229, 0.2), rgba(63, 202, 207, 0.1))",
              }}
            >
              <CardMedia
                component="img"
                image={pet.imageUrl}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  p: 2,
                }}
              />
            </Box>

            {/* Details */}
            <CardContent
              sx={{
                display: "flex",
                flex: 1,
                flexDirection: "column",
                justifyContent: "center",
                gap: 1.5,
                p: 4,
              }}
            >
              <Typography
                variant="h4"
                fontWeight="bold"
                sx={{
                  background: "linear-gradient(135deg, #F620EE, #5F2E8A)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                🐾 {pet.name}
              </Typography>

              <Divider sx={{ borderColor: "rgba(95, 46, 138, 0.2)" }} />

              {Object.entries(pet).map(([key, value]) => {
                if (key === "id" || key === "imageUrl" || key === "name")
                  return null;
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
                    {key === "adopted" ? (
                      <Chip
                        label={
                          value.toString() === "true" ? "Adopted" : "Available"
                        }
                        size="small"
                        sx={{
                          backgroundColor:
                            value.toString() === "true"
                              ? "rgba(95, 46, 138, 0.2)"
                              : "rgba(63, 202, 207, 0.3)",
                          color:
                            value.toString() === "true" ? "#5F2E8A" : "#1a8a8e",
                          fontWeight: "bold",
                        }}
                      />
                    ) : (
                      <Typography variant="body1">
                        {value.toString()}
                      </Typography>
                    )}
                  </Box>
                );
              })}

              <Divider sx={{ borderColor: "rgba(95, 46, 138, 0.2)" }} />

              <Box sx={{ mt: 1 }}>
                {user && !pet.adopted && (
                  <CustomButton label="🐶 Adopt Me!" onClick={handleClick} />
                )}
                {!user && (
                  <Typography variant="body2" color="text.secondary">
                    Please{" "}
                    <Link
                      onClick={() => navigate("/auth/register")}
                      sx={{ cursor: "pointer", color: "#F620EE" }}
                    >
                      register
                    </Link>{" "}
                    first to adopt a pet!
                  </Typography>
                )}
                {pet.adopted && (
                  <Typography variant="body2" color="text.secondary">
                    <Link
                      onClick={() => navigate("/")}
                      sx={{ cursor: "pointer", color: "#3FCACF" }}
                    >
                      Continue browsing
                    </Link>
                  </Typography>
                )}
              </Box>
            </CardContent>
          </Box>
        </Card>
      </Box>

      <CustomAlert
        open={success}
        autoHideDuration={2000}
        onClose={() => setSuccess(false)}
        message="Pet adopted! 🎉"
        severity="success"
      />
      <CustomAlert
        open={error}
        autoHideDuration={2000}
        onClose={() => setError(false)}
        message="Something went wrong!"
        severity="error"
      />
    </>
  );
};
