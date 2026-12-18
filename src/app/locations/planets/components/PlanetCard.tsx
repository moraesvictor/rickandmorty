import Link from "next/link";

type PlanetCardProps = {
    id: number;
    name: string;
    dimension: string;
    residents: number;
};

export const formatDimension = (dimension: string) =>
    !dimension || dimension.toLowerCase() === "unknown" ? "Unknown dimension" : dimension;

export const formatResidents = (residents: number) =>
    `${residents} ${residents === 1 ? "resident" : "residents"}`;

export const PlanetCard = ({ id, name, dimension, residents }: PlanetCardProps) => (
    <Link
        href={`/locations/planets/${id}`}
        aria-labelledby={`planet-${id}-name`}
        aria-describedby={`planet-${id}-info`}
        className="flex h-full min-h-[76px] items-center gap-4 rounded-xl border-2 border-[#bfde42] bg-white px-[18px] py-4 text-gray-800 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gray-900 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
    >
        <span aria-hidden="true" className="h-11 w-11 shrink-0 rounded-full bg-[#42b4ca]" />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h2 id={`planet-${id}-name`} className="break-words text-lg font-semibold leading-snug">{name}</h2>
            <p id={`planet-${id}-info`} className="text-sm text-gray-600">
                {formatDimension(dimension)} · <span className="whitespace-nowrap">{formatResidents(residents)}</span>
            </p>
        </div>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 6 6 6-6 6" />
        </svg>
    </Link>
);
