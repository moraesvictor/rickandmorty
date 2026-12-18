import { Loading } from "@/app/components/Loading/Loading";
import { LocationRowsSkeleton } from "@/app/components/Loading/Skeletons";

export default function LoadingOthers() {
    return (
        <>
            <LocationRowsSkeleton />
            <Loading />
        </>
    )
}
