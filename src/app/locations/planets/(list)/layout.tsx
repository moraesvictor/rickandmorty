import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Planets",
};

export default function PlanetsListLayout({ children }: { children: React.ReactNode }) {
    return children;
}
