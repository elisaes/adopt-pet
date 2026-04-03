import { useEffect } from "react";
import { getPetById } from "../services/petService";
import type { Pet } from "../types/pet";

interface UsePetProps {
  petId: string | undefined;
  pet?: Pet | null;
  setPet: React.Dispatch<React.SetStateAction<Pet | null>>;
}

export const usePet = ({ petId, setPet, pet }: UsePetProps) => {
  useEffect(() => {
    if (!petId) return;
    if (pet) {
      setPet(pet);
      return;
    }
    const getPetDetails = async () => {
      const pet = await getPetById(petId);
      setPet(pet);
    };
    getPetDetails();
  }, [petId]);
};
