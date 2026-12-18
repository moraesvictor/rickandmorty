"use client";

import { fetchCharacter, fetchLocationsByType, fetchMultiplesCharacter } from "@/app/lib/actions";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { LocationRow } from "./components/LocationRow";
import xablau from '@/assets/dimension-icon.svg'
import created from '@/assets/created-icon.svg'
import residentsIcon from '@/assets/residents-icon.svg'
import { Pagination } from "@/app/components/Pagination/Pagination";
import { Loading } from "@/app/components/Loading/Loading";
import { LocationRowsSkeleton } from "@/app/components/Loading/Skeletons";
import { ErrorState } from "@/app/components/ErrorState/ErrorState";
import { Metadata } from "next";


export default function Planets() {
    const [page, setPage] = useState(1)

    const { data, isLoading, isError, refetch, isFetching } = useQuery({ queryFn: () => fetchLocationsByType({ page, type: 'planet' }), queryKey: ['planet-locations', page] })

    const locations = data?.results || [];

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
                message="We couldn't load the planets. Check your connection and try again."
                onRetry={() => refetch()}
                isRetrying={isFetching}
            />
        )

    return (
        <div>
            {locations.map((location, index) => {
                return (
                    <div key={index} className="flex flex-col justify-center px-20">
                        <LocationRow
                            infos={
                                [
                                    { description: location.dimension, icon: xablau },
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
            {data && data.info.pages > 0 && (
                <Pagination className="w-[100vw] p-10" currentPage={page} onChangePage={(index) => setPage(index)} totalPages={data.info.pages} />
            )}
        </div>
    );
}