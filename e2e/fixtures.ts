import { test as base, expect, type Page } from "@playwright/test";

const API = "https://rickandmortyapi.com/api";
const PAGE_SIZE = 20;
const STATUSES = ["Alive", "Dead", "unknown"] as const;

const PIXEL = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
  "base64"
);

const character = (id: number, name: string, status: string) => ({
  id,
  name,
  status,
  species: "Human",
  type: "",
  gender: "Male",
  origin: { name: "Earth (C-137)", url: `${API}/location/1` },
  location: { name: "Citadel of Ricks", url: `${API}/location/3` },
  image: `https://rickandmortyapi.com/api/character/avatar/${id}.jpeg`,
  episode: [],
  url: `${API}/character/${id}`,
  created: "2017-11-04T18:48:46.250Z",
});

export const characters = [
  character(1, "Rick Sanchez", "Alive"),
  character(2, "Morty Smith", "Alive"),
  character(3, "Summer Smith", "Alive"),
  character(4, "Beth Smith", "Alive"),
  character(5, "Jerry Smith", "Alive"),
  character(6, "Abadango Cluster Princess", "Alive"),
  character(7, "Abradolf Lincler", "unknown"),
  character(8, "Adjudicator Rick", "Dead"),
  ...Array.from({ length: 37 }, (_, index) => character(100 + index, `Test Subject ${index + 1}`, STATUSES[index % 3])),
];

const location = (id: number, name: string, dimension: string, residents: number, type = "Planet") => ({
  id,
  name,
  type,
  dimension,
  residents: Array.from({ length: residents }, (_, index) => `${API}/character/${index + 1}`),
  url: `${API}/location/${id}`,
  created: "2017-11-10T12:42:04.162Z",
});

export const planets = [
  location(1, "Earth (C-137)", "Dimension C-137", 27),
  location(2, "Abadango", "unknown", 1),
  location(20, "Earth (Replacement Dimension)", "Replacement Dimension", 230),
  location(5, "Anatomy Park", "Dimension C-137", 0),
];

export const otherLocations = [
  location(3, "Citadel of Ricks", "unknown", 101, "Space station"),
  location(6, "Interdimensional Cable", "unknown", 62, "TV"),
  location(8, "Mr. Goldenfold's dream", "Dimension C-137", 1, "Dream"),
];

const locations = [...planets, ...otherLocations];

const paginate = <T>(items: T[], pageParam: string | null) => {
  const pages = Math.ceil(items.length / PAGE_SIZE);
  const page = Number(pageParam ?? "1");
  if (items.length === 0 || page > pages) return null;
  return {
    info: {
      count: items.length,
      pages,
      next: page < pages ? `?page=${page + 1}` : null,
      prev: page > 1 ? `?page=${page - 1}` : null,
    },
    results: items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
  };
};

const matchesName = (name: string, query: string | null) => !query || name.toLowerCase().includes(query.toLowerCase());

export const mockApi = async (page: Page) => {
  await page.route(`${API}/**`, async (route) => {
    const url = new URL(route.request().url());
    const params = url.searchParams;
    const headers = { "access-control-allow-origin": "*" };
    let body = null;

    if (url.pathname === "/api/character") {
      body = paginate(
        characters.filter(
          (item) =>
            matchesName(item.name, params.get("name")) &&
            (!params.get("status") || item.status.toLowerCase() === params.get("status"))
        ),
        params.get("page")
      );
    } else if (url.pathname.replace(/\/$/, "") === "/api/location") {
      body = paginate(
        locations.filter(
          (item) =>
            matchesName(item.name, params.get("name")) &&
            (!params.get("type") || item.type.toLowerCase() === params.get("type"))
        ),
        params.get("page")
      );
    } else {
      await route.abort();
      return;
    }

    if (body) await route.fulfill({ json: body, headers });
    else await route.fulfill({ status: 404, json: { error: "There is nothing here" }, headers });
  });

  await page.route("**/_next/image?**", (route) => route.fulfill({ body: PIXEL, contentType: "image/png" }));
};

export const test = base.extend<{ api: void }>({
  api: [
    async ({ page }, use) => {
      await mockApi(page);
      await use();
    },
    { auto: true },
  ],
});

export { expect };
