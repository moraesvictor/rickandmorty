"use client";
import { useQuery } from "@tanstack/react-query";
import { Card } from "../Card/Card";
import { Loading } from "../Loading/Loading";
import { CardGridSkeleton } from "../Loading/Skeletons";
import { Suspense, useState } from "react";
import { Pagination } from "../Pagination/Pagination";
import { Header } from "../Header/Header";
import { useDebouncedCallback } from "use-debounce";
import { useRouter } from "next/navigation";

interface RickAndMortyCharacter {
  created: string;
  episode: string[];
  gender: string;
  id: number;
  image: string;
  location: {
    name: string;
    url: string;
  };
  name: string;
  origin: {
    name: string;
    url: string;
  };
  species: string;
  status: string;
  type: string;
  url: string;
}

interface Info {
  count: number;
  next: string | null;
  pages: number;
  prev: string | null;
}

interface Data {
  info: Info;
  results: RickAndMortyCharacter[];
}

const emptyData: Data = {
  info: { count: 0, next: null, pages: 0, prev: null },
  results: [],
};

const fetchCharacters = async (page: number, name: string): Promise<Data> => {
  const params = new URLSearchParams({ page: String(page), name });
  const res = await fetch(`https://rickandmortyapi.com/api/character?${params}`, {
    cache: "no-cache",
  });
  if (res.status === 404) return emptyData;
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
  return res.json();
};

export const CardList = () => {
  const [page, setPage] = useState(1);
  const [name, setName] = useState("");
  const router = useRouter()
  const { data, isLoading, isError, refetch, isFetching } = useQuery<Data>({
    queryKey: ["characters", page, name],
    queryFn: () => fetchCharacters(page, name),
    refetchOnWindowFocus: false,
    staleTime: Infinity,
    retry: 1,
  });
  const handleSearch = useDebouncedCallback((searchTerm: string) => {
    setName(searchTerm.trim())
    setPage(1)
  }, 300)

  const characters = data?.results ?? []
  const totalPages = data?.info?.pages ?? 0
  const hasResults = !isLoading && !isError && characters.length > 0

  const renderContent = () => {
    if (isLoading)
      return (
        <>
          <CardGridSkeleton />
          <Loading />
        </>
      )
    if (isError)
      return (
        <div role="alert" className="flex flex-col items-center gap-4 py-16 text-center">
          <p className="text-lg">We couldn&apos;t load the characters. Check your connection and try again.</p>
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="min-h-11 rounded-lg bg-[#bfde42] px-6 py-2 font-bold text-gray-800 disabled:opacity-60"
          >
            {isFetching ? "Trying..." : "Try again"}
          </button>
        </div>
      )
    if (characters.length === 0)
      return (
        <p role="status" className="py-16 text-center text-lg">
          {name ? `No characters found for "${name}"` : "No characters found"}
        </p>
      )
    return (
      <div className="grid w-full grid-cols-1 gap-2 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {characters.map((char) => (
          <Suspense key={char.id}>
            <Card
              onClick={() => router.push(`/character/${char.id}`)}
              name={char.name}
              imageUrl={char.image}
              status={char.status}
            />
          </Suspense>
        ))}
      </div>
    )
  }

  return (
    <div className="w-full">
      <Header title="Characters" className="flex-wrap justify-between">
        <div className="flex w-full flex-col gap-1 sm:w-auto">
          <label htmlFor="character-search" className="text-sm font-bold">
            Search by name
          </label>
          <input
            id="character-search"
            type="search"
            placeholder="Type a name..."
            className="w-full rounded-lg border border-gray-700 p-3 text-base text-gray-800 active:border-2 sm:w-72"
            onChange={(event) => handleSearch(event.target.value)}
          />
        </div>
      </Header>
      {renderContent()}
      {hasResults && totalPages > 0 && (
        <Pagination
          className="mt-5"
          currentPage={page}
          onChangePage={(index) => setPage(index)}
          totalPages={totalPages}
        />
      )}
    </div>
  );
};
