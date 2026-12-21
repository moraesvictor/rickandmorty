import { Header } from "@/app/components/Header/Header";
import { Loading } from "@/app/components/Loading/Loading";
import { PlanetCardsSkeleton } from "@/app/components/Loading/Skeletons";

export default function LoadingOthers() {
  return (
    <div className="px-3 pb-24 sm:px-6 lg:px-12 xl:px-24">
      <Header title="Other locations" />
      <PlanetCardsSkeleton />
      <Loading />
    </div>
  );
}
