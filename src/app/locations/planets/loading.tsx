import { Loading } from "@/app/components/Loading/Loading";
import { LocationRowsSkeleton } from "@/app/components/Loading/Skeletons";

export default function LoadingPlanets() {
    return (
        <>
            <LocationRowsSkeleton />
            <Loading />
        </>
    )
}
