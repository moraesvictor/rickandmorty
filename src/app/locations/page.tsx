import Link from "next/link";
import Image from "next/image";
import planets from "@/assets/planets-filter.svg";
import others from "@/assets/others-filter.svg";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Locations",
};

export default function Locations() {
  return (
    <div className="h-[calc(100vh-457px)]">
      <h1 className="sr-only">Locations</h1>
      <div className="flex h-full w-full items-center justify-center">
        <Link
          href="locations/planets"
          className="mr-10 flex h-80 w-72 flex-col items-center justify-center rounded-2xl border-[3px] border-[#42b4ca]"
        >
          <Image alt="" src={planets} width={150} height={150} />
          <span className="mt-9 text-4xl font-semibold">Planets</span>
        </Link>
        <Link
          href="locations/others"
          className="flex h-80 w-72 flex-col items-center justify-center rounded-2xl border-[3px] border-[#42b4ca]"
        >
          <Image alt="" src={others} width={150} height={150} />
          <span className="mt-9 text-4xl font-semibold">Others</span>
        </Link>
      </div>
    </div>
  );
}
