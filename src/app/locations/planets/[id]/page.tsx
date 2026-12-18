import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchLocation, fetchResidents } from "@/app/lib/actions";
import { baseOpenGraph } from "@/app/lib/site";
import { formatDimension, formatResidents } from "../components/PlanetCard";
import { ResidentsGrid } from "./components/ResidentsGrid";

type Props = { params: Promise<{ id: string }> };

const formatType = (type: string) => type || "Unknown";

const describe = (name: string, type: string, dimension: string, residents: number) => {
    const place = formatDimension(dimension) === "Unknown dimension" ? "an unknown dimension" : dimension;
    const known = residents === 0 ? "no known residents" : `${residents} known ${residents === 1 ? "resident" : "residents"}`;
    return `${name}: ${formatType(type)} in ${place} with ${known}.`;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    const location = await fetchLocation(id).catch(() => undefined);

    if (location === null) notFound();
    if (!location) return { title: "Planet" };

    const description = describe(location.name, location.type, location.dimension, location.residents.length);

    return {
        title: location.name,
        description,
        openGraph: {
            ...baseOpenGraph,
            url: `/locations/planets/${id}`,
            title: location.name,
            description,
        },
        twitter: {
            card: "summary",
            title: location.name,
            description,
        },
    };
}

export default async function Planet({ params }: Props) {
    const { id } = await params;
    const location = await fetchLocation(id);

    if (!location) notFound();

    const residents = await fetchResidents(location.residents);
    const count = location.residents.length;
    const type = formatType(location.type);
    const dimension = formatDimension(location.dimension);

    const details = [
        { label: "Type", value: type },
        { label: "Dimension", value: dimension },
        { label: "Residents", value: String(count) },
    ];

    return (
        <div className="px-3 pb-24 pt-2 sm:px-6 lg:px-12 xl:px-24">
            <Link
                href="/locations/planets"
                className="-ml-2 inline-flex min-h-11 items-center gap-1 rounded-md px-2 font-semibold hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#42b4ca]"
            >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m15 6-6 6 6 6" />
                </svg>
                Back to planets
            </Link>
            <div className="mt-3 flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
                <section
                    aria-labelledby="planet-name"
                    className="relative overflow-hidden rounded-2xl bg-white p-6 text-gray-800 shadow-md lg:w-[340px] lg:shrink-0"
                >
                    <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                        <span aria-hidden="true" className="h-12 w-12 shrink-0 rounded-full bg-[#42b4ca] lg:h-20 lg:w-20" />
                        <h1 id="planet-name" className="min-w-0 break-words text-2xl font-bold leading-tight lg:text-3xl">
                            {location.name}
                        </h1>
                    </div>
                    <ul className="mt-4 flex flex-wrap gap-2 lg:hidden">
                        <li className="rounded-full bg-[#bfde42] px-3 py-1 text-sm font-semibold">Type: {type}</li>
                        <li className="rounded-full bg-[#bfde42] px-3 py-1 text-sm font-semibold">{dimension}</li>
                        <li className="rounded-full bg-[#bfde42] px-3 py-1 text-sm font-semibold">{formatResidents(count)}</li>
                    </ul>
                    <dl className="mt-6 hidden divide-y divide-gray-200 lg:block">
                        {details.map(({ label, value }) => (
                            <div key={label} className="flex flex-col gap-1 py-3">
                                <dt className="text-sm font-semibold text-[#1d7f91]">{label}</dt>
                                <dd className="break-words text-base">{value}</dd>
                            </div>
                        ))}
                    </dl>
                </section>
                <section aria-labelledby="residents-title" className="min-w-0 flex-1">
                    <h2 id="residents-title" className="mb-4 text-2xl font-bold">
                        Residents ({count})
                    </h2>
                    {residents.length === 0 ? (
                        <p role="status" className="rounded-2xl bg-white px-6 py-10 text-center text-lg text-gray-800 shadow-md">
                            No known residents on this planet.
                        </p>
                    ) : (
                        <ResidentsGrid residents={residents} />
                    )}
                </section>
            </div>
        </div>
    );
}
