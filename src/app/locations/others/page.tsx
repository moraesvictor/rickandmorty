"use client";

import { fetchLocations } from "@/app/lib/api";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/app/components/Header/Header";
import { Pagination } from "@/app/components/Pagination/Pagination";
import { Loading } from "@/app/components/Loading/Loading";
import { PlanetCardsSkeleton } from "@/app/components/Loading/Skeletons";
import { ErrorState } from "@/app/components/ErrorState/ErrorState";
import { LocationCard } from "../components/LocationCard";
import { formatDimension } from "../planets/components/PlanetCard";

const PAGE_SIZE = 20;

const fetchOtherLocations = async () => {
  const firstPage = await fetchLocations({ page: 1 });
  const totalPages = firstPage?.info?.pages ?? 1;
  const remainingPages = await Promise.all(
    Array.from({ length: totalPages - 1 }, (_, index) => fetchLocations({ page: index + 2 }))
  );

  return [firstPage, ...remainingPages]
    .flatMap((response) => response?.results ?? [])
    .filter((location) => !location.type.toLowerCase().includes("planet"));
};

const formatCount = (count: number) => `${count} ${count === 1 ? "location" : "locations"} found`;

const formatType = (type: string) => (!type || type.toLowerCase() === "unknown" ? "Unknown type" : type);

export default function Others() {
  const [page, setPage] = useState(1);

  const { data, isLoading, isError, refetch, isFetching } = useQuery({
    queryFn: fetchOtherLocations,
    queryKey: ["other-locations"],
  });

  const allLocations = data ?? [];
  const totalPages = Math.ceil(allLocations.length / PAGE_SIZE);
  const locations = allLocations.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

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
          message="We couldn't load the locations. Check your connection and try again."
          onRetry={() => refetch()}
          isRetrying={isFetching}
        />
      );

    if (locations.length === 0)
      return (
        <p role="status" className="py-16 text-center text-lg">
          No other locations found.
        </p>
      );

    return (
      <>
        <p role="status" className="mb-4 text-sm text-gray-600 dark:text-gray-400">
          {formatCount(allLocations.length)}
        </p>
        <ul className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {locations.map((location) => (
            <li key={location.id}>
              <LocationCard
                name={location.name}
                details={`${formatType(location.type)} · ${formatDimension(location.dimension)}`}
              />
            </li>
          ))}
        </ul>
        {totalPages > 1 && (
          <Pagination
            className="mt-8"
            currentPage={page}
            onChangePage={(index) => setPage(index)}
            totalPages={totalPages}
          />
        )}
      </>
    );
  };

  return (
    <div className="px-3 pb-24 sm:px-6 lg:px-12 xl:px-24">
      <Header title="Other locations" />
      {renderContent()}
    </div>
  );
}
