import { cache } from "react";

const API_URL = "https://rickandmortyapi.com/api";
const MAX_RETRIES = 2;
const RETRY_BUDGET_MS = 2000;

export class HttpError extends Error {
    status: number;

    constructor(status: number, message: string) {
        super(message);
        this.name = "HttpError";
        this.status = status;
    }
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const retryDelay = (res: Response, attempt: number) => {
    const retryAfter = Number(res.headers.get("retry-after"));
    if (Number.isFinite(retryAfter) && retryAfter > 0) return retryAfter * 1000;
    return 300 * 2 ** attempt;
};

const fetchWithRetry = async (url: string, init?: RequestInit) => {
    let spent = 0;
    for (let attempt = 0; ; attempt++) {
        const res = await fetch(url, init);
        if (res.status !== 429 || attempt >= MAX_RETRIES) return res;
        const delay = Math.min(retryDelay(res, attempt), RETRY_BUDGET_MS - spent);
        if (delay <= 0) return res;
        spent += delay;
        await wait(delay);
    }
};

interface Character {
    id: number;
    name: string;
    status: string;
    species: string;
    type: string | null;
    gender: string;
    origin: {
        name: string;
        url: string;
    };
    location: {
        name: string;
        url: string;
    };
    image: string;
    episode: string[];
    url: string;
    created: string;
}

export const fetchCharacter = cache(async (id: string): Promise<Character | null> => {
    if (!/^[1-9]\d*$/.test(id)) return null;

    const res = await fetchWithRetry(`${API_URL}/character/${id}`, { next: { revalidate: 86400 } });

    if (res.status === 404) return null;
    if (!res.ok) throw new HttpError(res.status, `Failed to fetch character ${id}: ${res.status}`);

    return res.json();
})

interface Location {
    info: {
        count: number;
        next: string;
        pages: number;
    }

    results: {
        id: number;
        name: string;
        type: string;
        dimension: string;
        residents: string[]; // List of URLs
        url: string; // URL to the location's own endpoint
        created: string; // Time at which the location was created in the database
    }[]
};


const fetchJson = async <T>(url: string): Promise<T> => {
    const res = await fetchWithRetry(url);
    if (!res.ok) throw new HttpError(res.status, `Request failed with status ${res.status}`);
    return res.json();
};

export const fetchLocationsByType = ({ type, page = 1 }: { page: number, type: string }) =>
    fetchJson<Location>(`${API_URL}/location?${new URLSearchParams({ page: String(page), type })}`);

export const fetchLocations = ({ page = 1 }: { page: number }) =>
    fetchJson<Location>(`${API_URL}/location/?page=${page}`);

export const fetchMultiplesCharacter = (id: string[]) =>
    fetchJson<Character[]>(`${API_URL}/character/${id}`);
