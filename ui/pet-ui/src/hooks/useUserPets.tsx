import { useEffect } from "react";

import type { Pet } from "../types/pet";
import { getUserPets } from "../services/petService";

interface UseUserPetsProps {
  userId: string | undefined;
  setUserPets: React.Dispatch<React.SetStateAction<Pet[] | null>>;
}

export const useUserPets = ({ setUserPets, userId }: UseUserPetsProps) => {
  useEffect(() => {
    if (!userId) return;
    const userPets = async () => {
      const userPets = await getUserPets(userId);
      setUserPets(userPets);
    };
    userPets();
  }, [userId]);
};
