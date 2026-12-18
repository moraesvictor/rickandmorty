"use client";

import { fetchLocations } from "@/app/lib/actions";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { LocationRow } from "../planets/components/LocationRow";
import dimensionIcon from '@/assets/dimension-icon.svg'
import created from '@/assets/created-icon.svg'
import residentsIcon from '@/assets/residents-icon.svg'
import { Pagination } from "@/app/components/Pagination/Pagination";
import { Loading } from "@/app/components/Loading/Loading";
import { LocationRowsSkeleton } from "@/app/components/Loading/Skeletons";
import { ErrorState } from "@/app/components/ErrorState/ErrorState";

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

export default function Others() {
    const [page, setPage] = useState(1)

    const { data, isLoading, isError, refetch, isFetching } = useQuery({ queryFn: fetchOtherLocations, queryKey: ['other-locations'] })

    const allLocations = data || [];
    const totalPages = Math.max(1, Math.ceil(allLocations.length / PAGE_SIZE));
    const locations = allLocations.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    if (isLoading)
        return (
            <>
                <LocationRowsSkeleton />
                <Loading />
            </>
        )

    if (isError)
        return (
            <ErrorState
                message="We couldn't load the locations. Check your connection and try again."
                onRetry={() => refetch()}
                isRetrying={isFetching}
            />
        )

    return (
        <div>
            {locations.map((location) => {
                return (
                    <div key={location.id} className="flex flex-col justify-center px-20">
                        <LocationRow
                            infos={
                                [
                                    { description: location.dimension, icon: dimensionIcon },
                                    { description: new Date(location.created).toLocaleDateString('pt-br'), icon: created },
                                    { icon: residentsIcon }
                                ]}
                            planetName={location.name || ""}
                            residentsUrl={location.residents}
                        />

                        <div className="h-[2px] w-full bg-[#bfde42] col-span-12" />

                    </div>

                );
            })}
            <Pagination className="w-[100vw] p-10" currentPage={page} onChangePage={(index) => setPage(index)} totalPages={totalPages} />
        </div>
    );
}
