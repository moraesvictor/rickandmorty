export interface PageInfo {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
}

export interface Paginated<T> {
    info: PageInfo;
    results: T[];
}

export interface ResourceLink {
    name: string;
    url: string;
}

export interface Character {
    id: number;
    name: string;
    status: string;
    species: string;
    type: string | null;
    gender: string;
    origin: ResourceLink;
    location: ResourceLink;
    image: string;
    episode: string[];
    url: string;
    created: string;
}

export type CharacterPage = Paginated<Character>;

export interface CharacterFilters {
    name: string;
    status: string;
    gender: string;
    page: number;
}

export interface Location {
    id: number;
    name: string;
    type: string;
    dimension: string;
    residents: string[];
    url: string;
    created: string;
}

export type LocationPage = Paginated<Location>;

export interface LocationsByTypeFilters {
    type: string;
    page: number;
    name?: string;
}

export type Resident = Pick<Character, "id" | "name" | "status" | "image">;
