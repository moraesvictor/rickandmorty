import Link from "next/link";

export default function PlanetNotFound() {
    return (
        <div className="flex flex-col items-center gap-4 px-6 py-16 text-center">
            <h1 className="text-3xl font-bold lg:text-4xl">Planet not found</h1>
            <p>This planet doesn&apos;t exist in any known dimension.</p>
            <Link
                href="/locations/planets"
                className="inline-flex min-h-11 items-center rounded-3xl border-4 border-[#bfde42] px-6 font-bold hover:bg-[#bfde42] hover:text-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#42b4ca]"
            >
                Back to planets
            </Link>
        </div>
    );
}
