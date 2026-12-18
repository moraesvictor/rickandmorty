import { Loading } from "@/app/components/Loading/Loading";

const bone = "rounded-md bg-gray-200 motion-safe:animate-pulse";

export default function LoadingPlanet() {
    return (
        <div className="px-3 pb-24 pt-2 sm:px-6 lg:px-12 xl:px-24">
            <div aria-hidden="true">
                <div className="flex min-h-11 items-center">
                    <div className="h-4 w-32 rounded-md bg-gray-400/40 motion-safe:animate-pulse dark:bg-gray-700" />
                </div>
                <div className="mt-3 flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
                    <div className="rounded-2xl bg-white p-6 shadow-md lg:w-[340px] lg:shrink-0">
                        <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                            <div className="h-12 w-12 shrink-0 rounded-full bg-gray-200 motion-safe:animate-pulse lg:h-20 lg:w-20" />
                            <div className={`h-8 w-3/4 ${bone}`} />
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2 lg:hidden">
                            <div className="h-7 w-28 rounded-full bg-gray-200 motion-safe:animate-pulse" />
                            <div className="h-7 w-32 rounded-full bg-gray-200 motion-safe:animate-pulse" />
                            <div className="h-7 w-24 rounded-full bg-gray-200 motion-safe:animate-pulse" />
                        </div>
                        <div className="mt-6 hidden flex-col gap-5 lg:flex">
                            {[0, 1, 2].map((index) => (
                                <div key={index} className="flex flex-col gap-2">
                                    <div className={`h-3 w-20 ${bone}`} />
                                    <div className={`h-4 w-40 ${bone}`} />
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="min-w-0 flex-1">
                        <div className="mb-4 h-8 w-48 rounded-md bg-gray-400/40 motion-safe:animate-pulse dark:bg-gray-700" />
                        <div className="grid w-full grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
                            {Array.from({ length: 8 }, (_, index) => (
                                <div key={index} className="flex flex-col rounded-md shadow-md">
                                    <div className="aspect-square w-full rounded-t-md bg-gray-400/40 motion-safe:animate-pulse dark:bg-gray-700" />
                                    <div className="flex items-center justify-between gap-2 rounded-b-md bg-white px-4 py-3">
                                        <div className={`h-4 w-1/2 ${bone}`} />
                                        <div className={`h-4 w-10 ${bone}`} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <Loading />
        </div>
    );
}
