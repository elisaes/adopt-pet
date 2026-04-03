import { useNavigate } from "react-router-dom";
import type { Pet } from "../types/pet";
import { Card, CardContent, Typography, CardMedia, Box } from "@mui/material";

interface PetCardProps {
  pet: Pet;
}

export const PetCard = ({ pet }: PetCardProps) => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(`/pets/${pet.id}`, { state: { pet } });
  };

  return (
    <Card
      onClick={handleClick}
      sx={{
        cursor: "pointer",
        borderRadius: 3,
        overflow: "hidden",
        border: "1px solid rgba(95, 46, 138, 0.2)",
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 8px 20px rgba(246, 32, 238, 0.3)",
        },
      }}
    >
      <CardMedia
        component="img"
        image={pet.imageUrl}
        sx={{
          height: 200,
          objectFit: "contain",
          backgroundColor: "#fafafa",
          p: 1,
        }}
      />
      <CardContent
        sx={{
          background:
            "linear-gradient(135deg, rgba(113, 167, 229, 0.15), rgba(95, 46, 138, 0.15))",
        }}
      >
        <Typography fontWeight="bold" sx={{ color: "#5F2E8A" }}>
          {pet.name}
        </Typography>
        {pet.adopted && (
          <Typography variant="caption" sx={{ color: "#F620EE" }}>
            ✓ Adopted
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};
