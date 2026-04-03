import { useState } from "react";
import { useUser } from "../context/UserContext";
import type { Pet } from "../types/pet";
import Grid from "@mui/material/Grid";
import { useUserPets } from "../hooks/useUserPets";
import { PetCard } from "../components/PetCard";
import { Typography, Box } from "@mui/material";

export const UserPetsPage = () => {
  const { user } = useUser();
  const [userPets, setUserPets] = useState<Pet[] | null>(null);
  useUserPets({ setUserPets, userId: user?.id });

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(160deg, rgba(113, 167, 229, 0.15), rgba(63, 202, 207, 0.1))",
        p: 4,
      }}
    >
      <Typography
        variant="h4"
        fontWeight="bold"
        textAlign="center"
        sx={{
          mb: 4,
          background: "linear-gradient(135deg, #F620EE, #5F2E8A)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        🐾 My Pets
      </Typography>

      <Grid container spacing={3}>
        {userPets &&
          userPets.map((pet) => (
            <Grid key={pet.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <PetCard pet={pet} />
            </Grid>
          ))}
      </Grid>

      {userPets && userPets.length === 0 && (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            mt: 10,
            gap: 2,
          }}
        >
          <Typography variant="h1">🐾</Typography>
          <Typography
            variant="h6"
            sx={{ color: "#5F2E8A", fontWeight: "bold" }}
          >
            You have no pets yet!
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Browse our pets and find your perfect match.
          </Typography>
        </Box>
      )}
    </Box>
  );
};
