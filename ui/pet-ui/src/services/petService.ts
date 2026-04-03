import { config } from "../config.tsx";
import axios from "axios";
import type { ApiPet, Pet } from "../types/pet.tsx";

const mapApiToPet = (data: ApiPet): Pet => {
    return {
        id: data.id,
        name: data.name,
        imageUrl: `${config.serverUrl}:${config.serverPort}/${data.image_url}`,
        species: data.species,
        description: data.description,
        adopted: data.adopted
    }
}

export const getPets = async () => {
    const url = `${config.serverUrl}:${config.serverPort}/pets`;

    try {
        const res = await axios.get(url);
        console.log("ELISA res.data", res.data)
        const pets: Pet[] = res.data.map((p: ApiPet) => {
            return mapApiToPet(p)
        })
        return pets
    } catch (e) {
        console.log(e)
        throw new Error("Error fetching pets")

    }
};

export const getPetById = async (petId: string) => {
    const url = `${config.serverUrl}:${config.serverPort}/pets/${petId}`;

    try {
        const res = await axios.get(url);
        const data: ApiPet = res.data
        const pet = mapApiToPet(data)
        return pet
    } catch (e) {
        console.log(e)
        throw new Error("Error fetching pet by id")
    }
}

export const adoptPet = async (petId: string, userId: string) => {
    if (!userId) {
        throw new Error("User not registered")
    }
    const url = `${config.serverUrl}:${config.serverPort}/pets/${userId}/${petId}/adopt`;
    let adopted: boolean = false
    try {
        const res = await axios.post(url, null,
            {
                params: {
                    user_id: petId
                }
            }
        )
        if (res.status >= 200 && res.status < 399) {
            adopted = true
        }
        return adopted
    } catch (e) {
        console.log(e)
        throw new Error("Error adopting pet")
    }
}
export const getUserPets = async (userId: string) => {
    const url = `${config.serverUrl}:${config.serverPort}/users/${userId}/pets`;
    try {
        const res = await axios.get(url)
        const pets: Pet[] = res.data.map((p: ApiPet) => {
            return mapApiToPet(p)
        })
        return pets
    } catch (e) {
        console.log(e)
        throw new Error("Error fetching user pets")
    }
}
