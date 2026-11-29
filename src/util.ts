export const SPECIALIZATION = ["ShowJumping", "Dressage", "Triathlon"] as const
export type Specialization = (typeof SPECIALIZATION)[number]
export const SPECIALIZATION_LABELS: Record<Specialization, string> = {
    ShowJumping: "Конкур",
    Dressage: "Выездка",
    Triathlon: "Троеборье",
}

export const BREED = ["RWP", "OrlovTrotter", "Trakehner", "KWPN", "Budyonovskaya",
    "Sangerschneider", "TrojanPony", "Crossbreed"] as const
export type Breed = (typeof BREED)[number]
export const BREED_LABELS: Record<Breed, string> = {
    RWP: "РВП",
    OrlovTrotter: "Орловский рысак",
    Trakehner: "Тракененская",
    KWPN: "КВПН",
    Budyonovskaya: "Будённовская",
    Sangerschneider: "Зангершнайде",
    TrojanPony: "Троянский пони",
    Crossbreed: "Помесь",
}

export const GENDER = ["Mare", "Stallion", "Gelding"] as const
export type Gender = (typeof GENDER)[number]
export const GENDER_LABELS: Record<Gender, string> = {
    Mare: "Кобыла",
    Stallion: "Жеребец",
    Gelding: "Мерин",
}
