import axios, { AxiosError, type AxiosResponse } from "axios";
import { config } from "../config";
import type { LoginUser, RegisterUser } from "../types/auth";
import type { returnUserApi, User } from "../types/user";

const mapApiUserToUser = (apiUser: returnUserApi): User => {
    return {
        id: apiUser.id,
        email: apiUser.email,
        username: apiUser.username,
    }

}

export const register = async (data: RegisterUser): Promise<User> => {
    const url = `${config.serverUrl}:${config.serverPort}/auth/register`;
    try {
        const res = await axios.post(url, data)
        console.log("ELISA res.data in register", res.data)
        console.log("ELISA res.data.user in register", res.data.user)
        const apiUser = res.data.user
        const user = mapApiUserToUser(apiUser)
        return user
    } catch (e) {
        throw new Error("Error registering user")
    }
}

export const login = async (data: LoginUser): Promise<User> => {
    const url = `${config.serverUrl}:${config.serverPort}/auth/login`;
    try {
        const res: AxiosResponse = await axios.post(url, data)
        const user = mapApiUserToUser(res.data.user)
        return user
    } catch (e: any) {
        console.log(e)
        if (e.type === AxiosError) {
            throw new Error(e.message)
        }
        throw e
    }
}