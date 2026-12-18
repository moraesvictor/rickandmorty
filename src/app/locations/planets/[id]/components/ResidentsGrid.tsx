"use client";

import { useEffect, useRef, useState } from "react";
import { Card } from "@/app/components/Card/Card";
import type { Resident } from "@/app/lib/actions";

const PAGE_SIZE = 20;
const FIRST_ROW = 4;

export const ResidentsGrid = ({ residents }: { residents: Resident[] }) => {
    const [visible, setVisible] = useState(PAGE_SIZE);
    const listRef = useRef<HTMLUListElement>(null);
    const focusIndex = useRef<number | null>(null);

    useEffect(() => {
        if (focusIndex.current === null) return;
        listRef.current?.querySelectorAll("a")[focusIndex.current]?.focus();
        focusIndex.current = null;
    }, [visible]);

    const shown = residents.slice(0, visible);
    const remaining = residents.length - shown.length;

    const showMore = () => {
        focusIndex.current = visible;
        setVisible((current) => current + PAGE_SIZE);
    };

    return (
        <>
            <ul ref={listRef} className="grid w-full grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
                {shown.map((resident, index) => (
                    <li key={resident.id} className="flex flex-col [&>a]:flex-grow">
                        <Card
                            href={`/character/${resident.id}`}
                            imageUrl={resident.image}
                            status={resident.status}
                            name={resident.name}
                            priority={index < FIRST_ROW}
                        />
                    </li>
                ))}
            </ul>
            {remaining > 0 && (
                <div className="mt-8 flex flex-col items-center gap-3">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Showing {shown.length} of {residents.length} residents
                    </p>
                    <button
                        type="button"
                        onClick={showMore}
                        className="min-h-11 rounded-lg bg-[#bfde42] px-6 py-2 font-bold text-gray-800 hover:brightness-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#42b4ca]"
                    >
                        Show more residents
                    </button>
                </div>
            )}
        </>
    );
};
