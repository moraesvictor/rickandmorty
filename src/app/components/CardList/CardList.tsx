"use client";
import { useQuery } from "@tanstack/react-query";
import { Card } from "../Card/Card";
import { Loading } from "../Loading/Loading";
import { CardGridSkeleton } from "../Loading/Skeletons";
import { ErrorState } from "../ErrorState/ErrorState";
import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Pagination } from "../Pagination/Pagination";
import { Header } from "../Header/Header";
import { useDebouncedCallback } from "use-debounce";
import { type CharacterFilters, type CharacterPage, fetchCharacters } from "@/app/lib/api";
import { FilterChips, FilterOption } from "../FilterChips/FilterChips";
import aliveIcon from "@/assets/alive_icon.svg";
import deadIcon from "@/assets/dead_icon.svg";
import unknownIcon from "@/assets/unknown_icon.svg";

const STATUS_OPTIONS: FilterOption[] = [
  { value: "", label: "All" },
  { value: "alive", label: "Alive", icon: aliveIcon },
  { value: "dead", label: "Dead", icon: deadIcon },
  { value: "unknown", label: "Unknown", icon: unknownIcon },
];

const GENDER_OPTIONS: FilterOption[] = [
  { value: "", label: "All" },
  { value: "female", label: "Female" },
  { value: "male", label: "Male" },
  { value: "genderless", label: "Genderless" },
  { value: "unknown", label: "Unknown" },
];

const pickOption = (options: FilterOption[], value: string | null) =>
  options.some((option) => option.value === value) ? (value as string) : "";

const parsePage = (value: string | null) => {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? page : 1;
};

export const CardList = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const name = (searchParams.get("name") ?? "").trim();
  const status = pickOption(STATUS_OPTIONS, searchParams.get("status"));
  const gender = pickOption(GENDER_OPTIONS, searchParams.get("gender"));
  const page = parsePage(searchParams.get("page"));

  const [searchInput, setSearchInput] = useState(name);
  const [syncedName, setSyncedName] = useState(name);
  if (syncedName !== name) {
    setSyncedName(name);
    if (searchInput.trim() !== name) setSearchInput(name);
  }

  const buildUrl = (changes: Partial<CharacterFilters>) => {
    const next = { name: searchInput.trim(), status, gender, page: 1, ...changes };
    const params = new URLSearchParams();
    if (next.name) params.set("name", next.name);
    if (next.status) params.set("status", next.status);
    if (next.gender) params.set("gender", next.gender);
    if (next.page > 1) params.set("page", String(next.page));
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  };

  const { data, isLoading, isError, refetch, isFetching } = useQuery<CharacterPage>({
    queryKey: ["characters", { name, status, gender, page }],
    queryFn: () => fetchCharacters({ name, status, gender, page }),
  });

  const handleSearch = useDebouncedCallback((searchTerm: string) => {
    const term = searchTerm.trim();
    if (term !== name) router.replace(buildUrl({ name: term }), { scroll: false });
  }, 300);

  const updateQuery = (changes: Partial<CharacterFilters>) => {
    handleSearch.cancel();
    router.push(buildUrl(changes), { scroll: false });
  };

  const characters = data?.results ?? [];
  const totalPages = data?.info?.pages ?? 0;
  const hasResults = !isLoading && !isError && characters.length > 0;

  const renderContent = () => {
    if (isLoading)
      return (
        <>
          <CardGridSkeleton />
          <Loading />
        </>
      );
    if (isError)
      return (
        <ErrorState
          message="We couldn't load the characters. Check your connection and try again."
          onRetry={() => refetch()}
          isRetrying={isFetching}
        />
      );
    if (characters.length === 0)
      return (
        <p role="status" className="py-16 text-center text-lg">
          {name ? `No characters found for "${name}"` : "No characters found"}
          {(status || gender) && " with the selected filters"}
        </p>
      );
    return (
      <div className="grid w-full grid-cols-1 gap-2 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {characters.map((char) => (
          <Card
            key={char.id}
            href={`/character/${char.id}`}
            name={char.name}
            imageUrl={char.image}
            status={char.status}
          />
        ))}
      </div>
    );
  };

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
            value={searchInput}
            onChange={(event) => {
              setSearchInput(event.target.value);
              handleSearch(event.target.value);
            }}
          />
        </div>
      </Header>
      <div className="mb-4 flex flex-wrap gap-x-8 gap-y-3">
        <FilterChips
          name="status"
          legend="Status"
          options={STATUS_OPTIONS}
          value={status}
          onChange={(value) => updateQuery({ status: value })}
        />
        <FilterChips
          name="gender"
          legend="Gender"
          options={GENDER_OPTIONS}
          value={gender}
          onChange={(value) => updateQuery({ gender: value })}
        />
      </div>
      {renderContent()}
      {hasResults && totalPages > 0 && (
        <Pagination
          className="mt-5"
          currentPage={page}
          onChangePage={(index) => updateQuery({ page: index })}
          totalPages={totalPages}
        />
      )}
    </div>
  );
};
