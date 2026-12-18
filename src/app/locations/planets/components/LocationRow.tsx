"use client";
import { InfoTag } from "@/app/components/infoTag/InfoTag";
import { StaticImport } from "next/dist/shared/lib/get-img-props";

type Info = {
  icon: string | StaticImport;
  description?: string;
};

export const LocationRow = ({ planetName, infos }: { planetName: string; infos: Info[] }) => {
  return (
    <div className="flex h-[calc(100vh-457px)] items-center px-10 py-10">
      <div className="flex min-w-[45vw] items-center justify-center px-10">
        <h2 className="text-[40px]/[40px] font-bold">{planetName}</h2>
      </div>

      <div className="h-full w-[2px] bg-slate-600" />

      <div className="flex w-full items-center justify-center px-20">
        <InfoTag icon={infos[0].icon} title="Dimension" description={infos[0].description} />
      </div>
    </div>
  );
};
