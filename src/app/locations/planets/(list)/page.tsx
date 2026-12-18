"use client";

import { fetchLocationsByType } from "@/app/lib/actions";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { Header } from "@/app/components/Header/Header";
import { Pagination } from "@/app/components/Pagination/Pagination";
import { Loading } from "@/app/components/Loading/Loading";
import { PlanetCardsSkeleton } from "@/app/components/Loading/Skeletons";
import { ErrorState } from "@/app/components/ErrorState/ErrorState";
import { PlanetCard } from "../components/PlanetCard";

const parsePage = (value: string | null) => {
    const page = Number(value);
    return Number.isInteger(page) && page > 0 ? page : 1;
};

const formatCount = (count: number) => `${count} ${count === 1 ? "location" : "locations"} found`;

export default function Planets() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const name = (searchParams.get("name") ?? "").trim();
    const page = parsePage(searchParams.get("page"));

    const [input, setInput] = useState(name);
    const [syncedName, setSyncedName] = useState(name);
    if (name !== syncedName) {
        setSyncedName(name);
        if (input.trim() !== name) setInput(name);
    }

    const updateUrl = (next: { name: string; page: number }, mode: "push" | "replace") => {
        const params = new URLSearchParams();
        if (next.name) params.set("name", next.name);
        if (next.page > 1) params.set("page", String(next.page));
        const query = params.toString();
        router[mode](query ? `${pathname}?${query}` : pathname, { scroll: mode === "push" });
    };

    const handleSearch = useDebouncedCallback((value: string) => {
        const term = value.trim();
        if (term === name) return;
        updateUrl({ name: term, page: 1 }, "replace");
    }, 300);

    const { data, isLoading, isError, refetch, isFetching } = useQuery({
        queryKey: ["planet-locations", name, page],
        queryFn: () => fetchLocationsByType({ type: "planet", name, page }),
    });

    const locations = data?.results ?? [];
    const totalPages = data?.info.pages ?? 0;

    const renderContent = () => {
        if (isLoading)
            return (
                <>
                    <PlanetCardsSkeleton />
                    <Loading />
                </>
            );

        if (isError)
            return (
                <ErrorState
                    message="We couldn't load the planets. Check your connection and try again."
                    onRetry={() => refetch()}
                    isRetrying={isFetching}
                />
            );

        if (locations.length === 0)
            return (
                <p role="status" className="py-16 text-center text-lg">
                    {name ? `No planets found for “${name}”.` : "No planets found."}
                </p>
            );

        return (
            <>
                <p role="status" className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                    {formatCount(data?.info.count ?? locations.length)}
                </p>
                <ul className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {locations.map((location) => (
                        <li key={location.id}>
                            <PlanetCard
                                id={location.id}
                                name={location.name}
                                dimension={location.dimension}
                                residents={location.residents.length}
                            />
                        </li>
                    ))}
                </ul>
                {totalPages > 1 && (
                    <Pagination
                        className="mt-8"
                        currentPage={page}
                        onChangePage={(index) => updateUrl({ name, page: index }, "push")}
                        totalPages={totalPages}
                    />
                )}
            </>
        );
    };

    return (
        <div className="px-3 pb-24 sm:px-6 lg:px-12 xl:px-24">
            <Header title="Planets" />
            <div className="mb-6 flex w-full flex-col gap-1 sm:w-auto">
                <label htmlFor="planet-search" className="text-sm font-bold">
                    Search planets by name
                </label>
                <input
                    id="planet-search"
                    type="search"
                    value={input}
                    placeholder="e.g. Earth"
                    className="min-h-11 w-full rounded-lg border border-gray-700 p-3 text-base text-gray-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#42b4ca] sm:w-80"
                    onChange={(event) => {
                        setInput(event.target.value);
                        handleSearch(event.target.value);
                    }}
                />
            </div>
            {renderContent()}
        </div>
    );
}
