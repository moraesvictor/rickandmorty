"use client"
import { InfoTag } from "@/app/components/infoTag/InfoTag";
import { StaticImport } from "next/dist/shared/lib/get-img-props";

type Info = {
    icon: string | StaticImport
    description?: string;
}

export const LocationRow = ({ planetName, infos }: { planetName: string, infos: Info[] }) => {

    return (
        <div className="h-[calc(100vh-457px)] flex px-10 py-10 items-center">
            <div className="flex justify-center items-center px-10 min-w-[45vw]">
                <span className="text-[40px]/[40px] font-bold">{planetName}</span>
            </div>

            <div className="h-full w-[2px] bg-slate-600" />

            <div className="flex items-center justify-center w-full px-20">
                <InfoTag icon={infos[0].icon} title="Dimension" description={infos[0].description} />
            </div>
        </div>
    );
}
