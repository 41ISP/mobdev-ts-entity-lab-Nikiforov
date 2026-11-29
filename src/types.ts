import type { Breed, Gender, Specialization } from "./util"

export interface IStrapiResponse<T> {
    data: T
    meta: IMeta
}

export interface IMeta {
    pagination: IPagination
}

export interface IPagination {
    page: number
    pageSize: number
    pageCount: number
    total: number
}

export interface IMedia {
    id: number
    documentId: string
    name: string
    alternativeText: string | null
    width: number
    height: number
    url: string
}

export interface IHorse {
    id: number
    documentId: string
    createdAt: string
    updatedAt: string
    publishedAt: string
    name: string
    DOB?: string | null
    owner?: string | null
    suit?: string | null
    height?: number | null
    training?: boolean | null
    specialization?: Specialization | null
    breed: Breed
    gender: Gender
    photo?: IMedia[] | null
}

export type IHorseInput = Omit<
    IHorse, "id" | "documentId" | "createdAt" | "updatedAt" | "publishedAt" | "photo">
