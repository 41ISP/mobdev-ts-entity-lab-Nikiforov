import { create } from "zustand"
import { api, getErrorMessage } from "../api"
import type { IHorse, IHorseInput } from "../types"

interface IHorseStore {
    horses: IHorse[]
    isLoading: boolean
    error: string | null
    getHorses: () => Promise<void>
    addHorse: (data: IHorseInput) => Promise<void>
    removeHorse: (documentId: string) => Promise<void>
}

export const useHorsesStore = create<IHorseStore>((set, get) => ({
    horses: [],
    isLoading: false,
    error: null,

    getHorses: async () => {
        set({ isLoading: true, error: null })
        try {
            const res = await api.getHorses()
            set({ horses: res })
        } catch (error) {
            set({ error: getErrorMessage(error, "Ошибка загрузки") })
        } finally {
            set({ isLoading: false })
        }
    },

    addHorse: async (data: IHorseInput) => {
        await api.createHorse(data)
        await get().getHorses()
    },

    removeHorse: async (documentId: string) => {
        try {
            await api.deleteHorse(documentId)
            await get().getHorses()
        } catch (error) {
            set({ error: getErrorMessage(error, "Ошибка удаления") })
        }
    },
}))
