import { useState } from "react";
import type { Pet } from "../types/pet";
import { usePets } from "../hooks/usePets";
import { PetCard } from "../components/PetCard";
import { Grid, Box, Typography } from "@mui/material";
import { useUser } from "../context/UserContext";

export const HomePage = () => {
  const [pets, setPets] = useState<Pet[]>([]);
  const { user } = useUser();

  usePets({ setPets });

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(160deg, rgba(113, 167, 229, 0.15), rgba(63, 202, 207, 0.1))",
        p: 4,
      }}
    >
      {!user && (
        <Typography
          variant="h2"
          sx={{
            mb: 4,
            textAlign: "center",
            background: "linear-gradient(135deg, #F620EE, #5F2E8A)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          🐾 Find Your Perfect Pet
        </Typography>
      )}
      {user && (
        <Typography
          variant="h5"
          sx={{
            mb: 4,
            textAlign: "center",
            background: "linear-gradient(135deg, #1a470b, #093d0f)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {" "}
          Hello {user.username}, ready to find you pet?
        </Typography>
      )}

      <Grid container spacing={3}>
        {pets.map((pet) => (
          <Grid key={pet.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
            <PetCard pet={pet} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};
