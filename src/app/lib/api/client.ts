import { cache } from "react";
import type { Character, CharacterFilters, CharacterPage, Location, LocationPage, LocationsByTypeFilters, Paginated, Resident } from "./types";

export const API_URL = "https://rickandmortyapi.com/api";
const MAX_RETRIES = 2;
const RETRY_BUDGET_MS = 2000;
const DAILY = { next: { revalidate: 86400 } };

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

const emptyPage = <T>(): Paginated<T> => ({
    info: { count: 0, pages: 0, next: null, prev: null },
    results: [],
});

const isValidId = (id: string) => /^[1-9]\d*$/.test(id);

const fetchJson = async <T>(url: string): Promise<T> => {
    const res = await fetchWithRetry(url);
    if (!res.ok) throw new HttpError(res.status, `Request failed with status ${res.status}`);
    return res.json();
};

export const fetchCharacter = cache(async (id: string): Promise<Character | null> => {
    if (!isValidId(id)) return null;

    const res = await fetchWithRetry(`${API_URL}/character/${id}`, DAILY);

    if (res.status === 404) return null;
    if (!res.ok) throw new HttpError(res.status, `Failed to fetch character ${id}: ${res.status}`);

    return res.json();
});

export const fetchCharacters = async ({ name, status, gender, page }: CharacterFilters): Promise<CharacterPage> => {
    const params = new URLSearchParams({ page: String(page) });
    if (name) params.set("name", name);
    if (status) params.set("status", status);
    if (gender) params.set("gender", gender);
    const res = await fetchWithRetry(`${API_URL}/character?${params}`);
    if (res.status === 404) return emptyPage();
    if (!res.ok) throw new HttpError(res.status, `Request failed with status ${res.status}`);
    return res.json();
};

export const fetchLocationsByType = async ({ type, page = 1, name = "" }: LocationsByTypeFilters): Promise<LocationPage> => {
    const params = new URLSearchParams({ page: String(page), type });
    if (name) params.set("name", name);
    try {
        return await fetchJson<LocationPage>(`${API_URL}/location?${params}`);
    } catch (error) {
        if (error instanceof HttpError && error.status === 404) return emptyPage();
        throw error;
    }
};

export const fetchLocations = ({ page = 1 }: { page: number }) =>
    fetchJson<LocationPage>(`${API_URL}/location/?page=${page}`);

export const fetchLocation = cache(async (id: string): Promise<Location | null> => {
    if (!isValidId(id)) return null;

    const res = await fetchWithRetry(`${API_URL}/location/${id}`, DAILY);

    if (res.status === 404) return null;
    if (!res.ok) throw new HttpError(res.status, `Failed to fetch location ${id}: ${res.status}`);

    return res.json();
});

export const fetchResidents = cache(async (urls: string[]): Promise<Resident[]> => {
    const ids = urls.map((url) => url.split("/").pop()).filter((id): id is string => Boolean(id));
    if (ids.length === 0) return [];

    const res = await fetchWithRetry(`${API_URL}/character/${ids.join(",")}`, DAILY);

    if (!res.ok) throw new HttpError(res.status, `Failed to fetch residents: ${res.status}`);

    const data: Character | Character[] = await res.json();
    const characters = Array.isArray(data) ? data : [data];

    return characters.map(({ id, name, status, image }) => ({ id, name, status, image }));
});
