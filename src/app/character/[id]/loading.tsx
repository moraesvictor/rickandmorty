import { Loading } from "@/app/components/Loading/Loading";
import { CharacterSkeleton } from "@/app/components/Loading/Skeletons";

export default function LoadingCharacter() {
    return (
        <>
            <CharacterSkeleton />
            <Loading />
        </>
    )
}
