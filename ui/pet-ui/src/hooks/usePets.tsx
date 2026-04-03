import { useEffect } from "react";
import type { Pet } from "../types/pet";
import { getPets } from "../services/petService";

type UsePetsProps = {
  setPets: React.Dispatch<React.SetStateAction<Pet[]>>;
};

export const usePets = ({ setPets }: UsePetsProps) => {
  useEffect(() => {
    const fetchPets = async () => {
      const data = await getPets();
      setPets(data);
    };
    fetchPets();
  }, [setPets]);
};
