import { Metadata } from "next";
import { Suspense } from "react";
import { CardList } from "./components/CardList/CardList";
import { CardGridSkeleton } from "./components/Loading/Skeletons";
import { SITE_NAME } from "./lib/site";

export const metadata: Metadata = {
  title: { absolute: `Characters | ${SITE_NAME}` },
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between px-3 pb-24 sm:px-6 lg:px-12 xl:px-24">
      <Suspense fallback={<CardGridSkeleton />}>
        <CardList />
      </Suspense>
    </div>
  );
}
