import axios from "axios"
import type { IHorse, IHorseInput, IStrapiResponse } from "./types"

export const API_URL = import.meta.env.VITE_API_URL
const API_KEY = import.meta.env.VITE_API_KEY

export const apiInstance = axios.create({
    baseURL: API_URL + "/api",
    headers: {
        Authorization: `Bearer ${API_KEY}`,
    },
})

const getHorses = async (): Promise<IHorse[]> => {
    const res = await apiInstance.get<IStrapiResponse<IHorse[]>>("/horses", {
        params: {
            populate: "*",
        },
    })
    return res.data.data
}

const createHorse = (data: IHorseInput) =>
    apiInstance.post<IStrapiResponse<IHorse>>("/horses", { data })

const deleteHorse = (documentId: string) =>
    apiInstance.delete(`/horses/${documentId}`)

export const api = { getHorses, deleteHorse, createHorse }

export const getErrorMessage = (error: unknown, fallback: string): string => {
    if (axios.isAxiosError(error)) {
        return error.response?.data?.error?.message ?? error.message
    }
    return fallback
}
