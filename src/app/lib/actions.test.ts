import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HttpError, fetchCharacter, fetchCharacters, fetchLocation, fetchLocations, fetchLocationsByType, fetchResidents } from "./actions";

const API_URL = "https://rickandmortyapi.com/api";

const json = (body: unknown, init: ResponseInit = {}) =>
  new Response(JSON.stringify(body), {
    ...init,
    headers: { "content-type": "application/json", ...init.headers },
  });

const status = (code: number, headers: Record<string, string> = {}) => new Response(null, { status: code, headers });

const characterPage = {
  info: { count: 1, pages: 1, next: null, prev: null },
  results: [{ id: 1, name: "Rick Sanchez" }],
};

const fetchMock = vi.fn<typeof fetch>();

const calledUrl = (index = 0) => new URL(String(fetchMock.mock.calls[index][0]));

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("fetchCharacters", () => {
  it("sends only the filters that are set and returns the page", async () => {
    fetchMock.mockResolvedValueOnce(json(characterPage));

    const result = await fetchCharacters({ name: "rick", status: "alive", gender: "", page: 2 });

    expect(result).toEqual(characterPage);
    const url = calledUrl();
    expect(`${url.origin}${url.pathname}`).toBe(`${API_URL}/character`);
    expect(Object.fromEntries(url.searchParams)).toEqual({ page: "2", name: "rick", status: "alive" });
  });

  it("treats 404 as an empty page", async () => {
    fetchMock.mockResolvedValueOnce(status(404));

    const result = await fetchCharacters({ name: "nobody", status: "", gender: "", page: 1 });

    expect(result).toEqual({ info: { count: 0, next: null, pages: 0, prev: null }, results: [] });
  });

  it("throws an HttpError with the status on server errors", async () => {
    fetchMock.mockResolvedValueOnce(status(500));

    const error = await fetchCharacters({ name: "", status: "", gender: "", page: 1 }).catch((e) => e);

    expect(error).toBeInstanceOf(HttpError);
    expect(error.status).toBe(500);
  });

  it("waits for Retry-After on 429 and retries", async () => {
    vi.useFakeTimers();
    fetchMock.mockResolvedValueOnce(status(429, { "retry-after": "1" })).mockResolvedValueOnce(json(characterPage));

    const promise = fetchCharacters({ name: "", status: "", gender: "", page: 1 });
    await vi.advanceTimersByTimeAsync(999);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);

    await expect(promise).resolves.toEqual(characterPage);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("uses exponential backoff when Retry-After is missing and gives up after two retries", async () => {
    vi.useFakeTimers();
    fetchMock.mockResolvedValue(status(429));

    const promise = fetchCharacters({ name: "", status: "", gender: "", page: 1 }).catch((e) => e);
    await vi.advanceTimersByTimeAsync(300);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(600);

    const error = await promise;
    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(error).toBeInstanceOf(HttpError);
    expect(error.status).toBe(429);
  });

  it("caps the total wait at the retry budget", async () => {
    vi.useFakeTimers();
    fetchMock.mockResolvedValue(status(429, { "retry-after": "5" }));

    const promise = fetchCharacters({ name: "", status: "", gender: "", page: 1 }).catch((e) => e);
    await vi.advanceTimersByTimeAsync(2000);

    const error = await promise;
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(error.status).toBe(429);
  });
});

describe("fetchCharacter", () => {
  it("returns null without calling the API for an invalid id", async () => {
    await expect(fetchCharacter("abc")).resolves.toBeNull();
    await expect(fetchCharacter("0")).resolves.toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns the character with a daily revalidation", async () => {
    fetchMock.mockResolvedValueOnce(json({ id: 2, name: "Morty Smith" }));

    await expect(fetchCharacter("2")).resolves.toEqual({ id: 2, name: "Morty Smith" });
    expect(fetchMock).toHaveBeenCalledWith(`${API_URL}/character/2`, { next: { revalidate: 86400 } });
  });

  it("returns null on 404", async () => {
    fetchMock.mockResolvedValueOnce(status(404));

    await expect(fetchCharacter("99999")).resolves.toBeNull();
  });

  it("throws an HttpError on server errors", async () => {
    fetchMock.mockResolvedValueOnce(status(503));

    await expect(fetchCharacter("3")).rejects.toMatchObject({ name: "HttpError", status: 503 });
  });
});

describe("fetchLocationsByType", () => {
  const locations = {
    info: { count: 1, pages: 1, next: null, prev: null },
    results: [{ id: 1, name: "Earth (C-137)" }],
  };

  it("filters by type and name", async () => {
    fetchMock.mockResolvedValueOnce(json(locations));

    await expect(fetchLocationsByType({ type: "planet", name: "earth", page: 1 })).resolves.toEqual(locations);
    expect(Object.fromEntries(calledUrl().searchParams)).toEqual({ page: "1", type: "planet", name: "earth" });
  });

  it("treats 404 as an empty list", async () => {
    fetchMock.mockResolvedValueOnce(status(404));

    await expect(fetchLocationsByType({ type: "planet", name: "zzz", page: 1 })).resolves.toEqual({
      info: { count: 0, next: null, prev: null, pages: 0 },
      results: [],
    });
  });

  it("rethrows other errors", async () => {
    fetchMock.mockResolvedValueOnce(status(502));

    await expect(fetchLocationsByType({ type: "planet", page: 1 })).rejects.toMatchObject({ status: 502 });
  });
});

describe("fetchLocations", () => {
  it("requests the given page", async () => {
    fetchMock.mockResolvedValueOnce(json({ info: {}, results: [] }));

    await fetchLocations({ page: 3 });

    expect(calledUrl().searchParams.get("page")).toBe("3");
  });

  it("does not treat 404 as empty", async () => {
    fetchMock.mockResolvedValueOnce(status(404));

    await expect(fetchLocations({ page: 99 })).rejects.toBeInstanceOf(HttpError);
  });
});

describe("fetchLocation", () => {
  it("returns null without calling the API for an invalid id", async () => {
    await expect(fetchLocation("abc")).resolves.toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns the location with a daily revalidation", async () => {
    fetchMock.mockResolvedValueOnce(json({ id: 1, name: "Earth (C-137)" }));

    await expect(fetchLocation("1")).resolves.toEqual({ id: 1, name: "Earth (C-137)" });
    expect(fetchMock).toHaveBeenCalledWith(`${API_URL}/location/1`, { next: { revalidate: 86400 } });
  });

  it("returns null on 404 and throws an HttpError on server errors", async () => {
    fetchMock.mockResolvedValueOnce(status(404)).mockResolvedValueOnce(status(500));

    await expect(fetchLocation("99999")).resolves.toBeNull();
    await expect(fetchLocation("2")).rejects.toMatchObject({ name: "HttpError", status: 500 });
  });
});

describe("fetchResidents", () => {
  const resident = (id: number) => ({ id, name: `Resident ${id}`, status: "Alive", image: `img/${id}`, species: "Human" });

  it("returns an empty list without calling the API", async () => {
    await expect(fetchResidents([])).resolves.toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("fetches every resident in a single request", async () => {
    fetchMock.mockResolvedValueOnce(json([resident(1), resident(2)]));

    const result = await fetchResidents([`${API_URL}/character/1`, `${API_URL}/character/2`]);

    expect(result).toEqual([
      { id: 1, name: "Resident 1", status: "Alive", image: "img/1" },
      { id: 2, name: "Resident 2", status: "Alive", image: "img/2" },
    ]);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(`${API_URL}/character/1,2`, { next: { revalidate: 86400 } });
  });

  it("normalizes the single object returned for one resident", async () => {
    fetchMock.mockResolvedValueOnce(json(resident(7)));

    await expect(fetchResidents([`${API_URL}/character/7`])).resolves.toEqual([
      { id: 7, name: "Resident 7", status: "Alive", image: "img/7" },
    ]);
  });
});
