import clsx from "clsx";

type BoneProps = { className?: string; light?: boolean; round?: boolean };

const Bone = ({ className, light, round }: BoneProps) => (
  <div
    className={clsx(
      "motion-safe:animate-pulse",
      round ? "rounded-full" : "rounded-md",
      light ? "bg-gray-200" : "bg-gray-400/40 dark:bg-gray-700",
      className
    )}
  />
);

export const CardGridSkeleton = ({ count = 12 }: { count?: number }) => (
  <div
    aria-hidden="true"
    className="grid w-full grid-cols-1 gap-2 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
  >
    {Array.from({ length: count }, (_, index) => (
      <div key={index} className="flex flex-col rounded-md shadow-md">
        <div className="aspect-square w-full rounded-t-md bg-gray-400/40 motion-safe:animate-pulse dark:bg-gray-700" />
        <div className="flex items-center justify-between gap-2 rounded-b-md bg-white px-4 py-3">
          <Bone className="h-4 w-1/2" light />
          <Bone className="h-4 w-14" light />
        </div>
      </div>
    ))}
  </div>
);

export const CharacterSkeleton = () => (
  <div
    aria-hidden="true"
    className="flex flex-col items-center gap-8 px-6 py-10 sm:px-10 lg:flex-row lg:justify-center lg:gap-20 lg:px-20 lg:py-16"
  >
    <Bone className="h-44 w-44 shrink-0 sm:h-56 sm:w-56 lg:h-[300px] lg:w-[300px]" round />
    <div className="grid w-full max-w-[800px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-0 lg:gap-y-4">
      <div className="flex flex-col items-center gap-3 sm:col-span-2 sm:flex-row sm:justify-center lg:col-span-12 lg:justify-start">
        <Bone className="h-10 w-56 lg:h-14 lg:w-80" />
        <Bone className="h-8 w-24" round />
      </div>
      {["lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-6"].map((span, index) => (
        <div key={index} className={clsx("flex w-full items-center", span)}>
          <Bone className="mr-4 h-9 w-9 shrink-0" round />
          <div className="flex w-full flex-col gap-2">
            <Bone className="h-4 w-20" />
            <Bone className="h-4 w-32" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const LocationRowsSkeleton = ({ count = 4 }: { count?: number }) => (
  <div aria-hidden="true">
    {Array.from({ length: count }, (_, index) => (
      <div key={index} className="flex flex-col justify-center px-20">
        <div className="flex h-40 items-center px-10 py-10">
          <div className="flex min-w-[45vw] items-center justify-center px-10">
            <Bone className="h-10 w-64" />
          </div>
          <div className="h-full w-[2px] bg-slate-600" />
          <div className="flex w-full items-center justify-center px-20">
            <Bone className="mr-4 h-9 w-9 shrink-0" round />
            <div className="flex w-full flex-col gap-2">
              <Bone className="h-4 w-24" />
              <Bone className="h-4 w-40" />
            </div>
          </div>
        </div>
        <div className="h-[2px] w-full bg-[#bfde42]" />
      </div>
    ))}
  </div>
);

export const PlanetCardsSkeleton = ({ count = 9 }: { count?: number }) => (
  <div aria-hidden="true" className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
    {Array.from({ length: count }, (_, index) => (
      <div
        key={index}
        className="flex min-h-[76px] items-center gap-4 rounded-xl border-2 border-gray-200 bg-white px-[18px] py-4"
      >
        <Bone className="h-11 w-11 shrink-0" light round />
        <div className="flex w-full flex-col gap-2">
          <Bone className="h-4 w-1/2" light />
          <Bone className="h-3 w-3/4" light />
        </div>
      </div>
    ))}
  </div>
);
